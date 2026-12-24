"""Bounded, read-only atomic PNG manifest validator (no engine/game imports)."""
import hashlib
import io
import json
import math
from pathlib import Path
import re
import stat
import struct

from PIL import Image

MAX_MANIFEST = 256 * 1024
MAX_ASSETS = 128
MAX_FILE = 8 * 1024 * 1024
MAX_TOTAL = 128 * 1024 * 1024
MAX_SIDE = 4096
MAX_PIXELS = 4 * 1024 * 1024
TOKEN = re.compile(r'[a-z0-9_-]{1,64}')
SEGMENT = re.compile(r'[A-Za-z0-9_-]{1,80}(?:\.[A-Za-z0-9_-]{1,40})?')
RESERVED = re.compile(r'(?i)(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\..*)?')
FIELDS = {'id', 'owner', 'variant', 'action', 'direction', 'frame', 'source',
          'runtime', 'source_sha256', 'runtime_sha256', 'canvas', 'alpha_bounds',
          'display_size', 'pivot', 'offset', 'collision', 'hotspot', 'depth_anchor',
          'provenance', 'review_status'}


def object_fields(value, keys, label):
    if not isinstance(value, dict) or set(value) != keys:
        raise ValueError(f'{label} has missing or unsupported fields')


def unique_json(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError('duplicate JSON key')
        result[key] = value
    return result


def reject_link(info):
    # Windows also has junctions/reparse points that are not regular symlinks.
    if stat.S_ISLNK(info.st_mode) or getattr(info, 'st_file_attributes', 0) & 0x400:
        raise ValueError('links and reparse points are unsupported')
    if not (stat.S_ISDIR(info.st_mode) or stat.S_ISREG(info.st_mode)):
        raise ValueError('expected regular file/directory')


def checked_file(root, name, png=True):
    if not isinstance(name, str) or len(name) > 240:
        raise ValueError('invalid path')
    parts = name.split('/')
    if any(not SEGMENT.fullmatch(x) or RESERVED.fullmatch(x) for x in parts):
        raise ValueError('unsafe portable relative path')
    if png and not name.lower().endswith('.png'):
        raise ValueError('expected independent PNG path')
    path = root
    for i, part in enumerate(parts):
        path = path / part
        info = path.lstat()
        reject_link(info)
        if i < len(parts) - 1 and not stat.S_ISDIR(info.st_mode):
            raise ValueError('expected directory component')
    if not stat.S_ISREG(info.st_mode) or info.st_nlink != 1:
        raise ValueError('expected independent regular file (no hard links)')
    if not path.resolve(strict=True).is_relative_to(root):
        raise ValueError('file escapes project root')
    return path, info.st_size


def read_bounded(path, limit):
    with path.open('rb') as handle:
        raw = handle.read(limit + 1)
    if len(raw) > limit:
        raise ValueError('file exceeds byte limit')
    return raw


def vec(value, count, label, low=-100000, high=100000, integers=False):
    if not isinstance(value, list) or len(value) != count:
        raise ValueError(f'invalid {label}')
    for x in value:
        if type(x) not in ((int,) if integers else (int, float)):
            raise ValueError(f'invalid {label}')
        if not low <= x <= high or not math.isfinite(x):
            raise ValueError(f'invalid {label}')
    return value


def inspect_png(raw):
    with Image.open(io.BytesIO(raw), formats=['PNG']) as im:
        w, h = im.size
        if not 1 <= w <= MAX_SIDE or not 1 <= h <= MAX_SIDE or w*h > MAX_PIXELS:
            raise ValueError('PNG dimensions exceed pixel budget')
        if im.mode != 'RGBA' or getattr(im, 'n_frames', 1) != 1:
            raise ValueError('expected single RGBA PNG')
        im.verify()
    with Image.open(io.BytesIO(raw), formats=['PNG']) as im:
        im.load()
        bounds = im.getchannel('A').getbbox()
        if bounds is None:
            raise ValueError('fully transparent PNG')
        return [w, h], list(bounds)


def validate_atomic(root):
    """Validate a stable, trusted local project; never write or import assets."""
    root = Path(root)
    reject_link(root.lstat())
    root = root.resolve(strict=True)
    if not root.is_dir():
        raise ValueError('expected project directory')
    manifest, size = checked_file(root, 'atomic.json', png=False)
    if size > MAX_MANIFEST:
        raise ValueError('manifest exceeds byte limit')
    try:
        doc = json.loads(read_bounded(manifest, MAX_MANIFEST), object_pairs_hook=unique_json)
    except RecursionError as exc:
        raise ValueError('manifest nesting exceeds bounds') from exc
    object_fields(doc, {'schema', 'mode', 'assets'}, 'manifest')
    if type(doc['schema']) is not int or doc['schema'] != 1 or doc['mode'] != 'atomic':
        raise ValueError('expected atomic schema 1')
    assets = doc['assets']
    if not isinstance(assets, list) or not 1 <= len(assets) <= MAX_ASSETS:
        raise ValueError('asset count exceeds bounds')
    ids, slots, paths, hashes = set(), set(), set(), {}
    total = valid = 0
    errors = []
    for index, asset in enumerate(assets):
        try:
            object_fields(asset, FIELDS, 'asset')
            for field in ('id', 'owner', 'variant', 'action', 'direction'):
                if not isinstance(asset[field], str) or not TOKEN.fullmatch(asset[field]):
                    raise ValueError(f'invalid {field}')
            frame = asset['frame']
            if type(frame) is not int or not 0 <= frame <= 99999:
                raise ValueError('invalid frame')
            slot = tuple(asset[k] for k in ('owner', 'variant', 'action', 'direction', 'frame'))
            if asset['id'] in ids or slot in slots:
                raise ValueError('duplicate asset id or owner slot')
            ids.add(asset['id'])
            slots.add(slot)
            canvas = vec(asset['canvas'], 2, 'canvas', 1, MAX_SIDE, True)
            if canvas[0]*canvas[1] > MAX_PIXELS:
                raise ValueError('canvas exceeds pixel budget')
            vec(asset['alpha_bounds'], 4, 'alpha bounds', 0, MAX_SIDE, True)
            vec(asset['display_size'], 2, 'display size', 0.001, 100000)
            pivot = vec(asset['pivot'], 2, 'pivot', 0, MAX_SIDE)
            if any(p > c for p, c in zip(pivot, canvas)):
                raise ValueError('pivot outside canvas')
            vec(asset['offset'], 2, 'offset')
            vec(asset['depth_anchor'], 2, 'depth anchor')
            if asset['hotspot'] is not None:
                vec(asset['hotspot'], 2, 'hotspot')
            if asset['collision'] is not None:
                collision = vec(asset['collision'], 4, 'collision')
                if collision[2] <= 0 or collision[3] <= 0:
                    raise ValueError('collision width and height must be positive')
            if not isinstance(asset['provenance'], str) or not 1 <= len(asset['provenance'].strip()) <= 512:
                raise ValueError('invalid provenance')
            if asset['review_status'] not in ('candidate', 'reviewed', 'rejected'):
                raise ValueError('invalid review status')
            cache = {}
            for role in ('source', 'runtime'):
                path, size = checked_file(root, asset[role])
                key = asset[role].casefold()
                claimed = asset[role + '_sha256']
                if not isinstance(claimed, str) or not re.fullmatch(r'[a-f0-9]{64}', claimed):
                    raise ValueError('invalid SHA-256')
                # A source may be its own runtime PNG; all other path reuse is forbidden.
                if key not in cache:
                    if key in paths:
                        raise ValueError('duplicate asset file path')
                    paths.add(key)
                    if size > MAX_FILE or total + size > MAX_TOTAL:
                        raise ValueError('PNG byte budget exceeded')
                    raw = read_bounded(path, min(MAX_FILE, MAX_TOTAL-total))
                    total += len(raw)
                    digest = hashlib.sha256(raw).hexdigest()
                    dimensions, bounds = inspect_png(raw)
                    if digest in hashes and hashes[digest] != asset['owner']:
                        raise ValueError('identical PNG bytes across owners')
                    hashes[digest] = asset['owner']
                    cache[key] = (digest, dimensions, bounds)
                elif asset['source'] != asset['runtime']:
                    raise ValueError('ambiguous case-only file alias')
                digest, dimensions, bounds = cache[key]
                if digest != claimed:
                    raise ValueError(f'{role} SHA-256 mismatch')
                if role == 'runtime' and (dimensions != canvas or bounds != asset['alpha_bounds']):
                    raise ValueError('runtime canvas or alpha bounds mismatch')
            valid += 1
        except (ValueError, OSError, SyntaxError, struct.error, Image.DecompressionBombError) as exc:
            errors.append({'index': index, 'error': str(exc)})
    return {'ok': not errors, 'mode': 'atomic', 'expected': len(assets), 'valid': valid,
            'files': len(paths), 'bytes_read': total, 'errors': errors}
