"""Small, local-only sprite pipeline. Original implementation; no game imports."""
import hashlib
import json
from pathlib import Path
import re
import struct

from PIL import Image, ImageDraw

MAX_FRAMES = 64
MAX_SIDE = 512
MAX_MANIFEST = 64 * 1024


def read_manifest(root):
    path = Path(root) / 'manifest.json'
    with path.open('rb') as stream:
        raw = stream.read(MAX_MANIFEST + 1)
    if len(raw) > MAX_MANIFEST:
        raise ValueError('manifest too large')
    m = json.loads(raw)
    if not isinstance(m, dict) or type(m.get('schema')) is not int or m['schema'] != 1:
        raise ValueError('unsupported manifest schema')
    if not isinstance(m.get('id'), str) or not re.fullmatch(r'[a-z0-9_-]{1,48}', m['id']):
        raise ValueError('invalid asset id')
    for key, low, high in [('width', 8, MAX_SIDE), ('height', 8, MAX_SIDE), ('frames', 1, MAX_FRAMES), ('fps', 1, 60)]:
        v = m.get(key)
        if type(v) is not int or not low <= v <= high:
            raise ValueError(f'{key} must be an integer from {low} to {high}')
    return m


def frame_path(root, index):
    root = Path(root).resolve()
    path = root / 'frames' / f'{index:03}.png'
    if not path.resolve().is_relative_to(root):
        raise ValueError('frame escapes project directory')
    return path


def generate(root, size=64, frames=8):
    if type(size) is not int or not 8 <= size <= MAX_SIDE or type(frames) is not int or not 1 <= frames <= MAX_FRAMES:
        raise ValueError('size or frame count outside supported range')
    root = Path(root)
    root.mkdir(parents=True, exist_ok=False)
    (root / 'frames').mkdir()
    m = dict(schema=1, id='bouncing_orb', width=size, height=size, frames=frames, fps=8)
    for i in range(frames):
        im = Image.new('RGBA', (size, size))
        draw = ImageDraw.Draw(im)
        r = max(1, size // 6)
        phase = min(i, frames - i) / max(1, frames // 2)
        y = size - r - 1 - round(phase * (size - 2 * r - 2))
        x = size // 2
        draw.ellipse((x-r, y-r, x+r, y+r), fill=(32, 170, 120, 255))
        im.save(frame_path(root, i), format='PNG')
    (root / 'manifest.json').write_text(json.dumps(m, indent=2) + '\n', encoding='utf-8')
    return m


def validate(root):
    m = read_manifest(root)
    errors, hashes = [], []
    for i in range(m['frames']):
        try:
            path = frame_path(root, i)
            if path.stat().st_size > 8 * 1024 * 1024:
                raise ValueError('frame exceeds byte limit')
            with Image.open(path, formats=['PNG']) as im:
                if im.size != (m['width'], m['height']) or im.mode != 'RGBA' or getattr(im, 'n_frames', 1) != 1:
                    raise ValueError('expected single RGBA PNG with manifest dimensions')
                im.verify()
            with Image.open(path, formats=['PNG']) as im:
                im.load()
                if im.getchannel('A').getbbox() is None:
                    raise ValueError('fully transparent frame')
            hashes.append(hashlib.sha256(path.read_bytes()).hexdigest())
        except (OSError, ValueError, SyntaxError, struct.error, Image.DecompressionBombError) as exc:
            errors.append({'frame': i, 'error': str(exc)})
    return {'ok': not errors, 'expected': m['frames'], 'valid': len(hashes), 'unique_files': len(set(hashes)), 'errors': errors}


def atlas(root, output):
    m = read_manifest(root)
    report = validate(root)
    if not report['ok']:
        raise ValueError('frame validation failed; run validate for details')
    output = Path(output)
    if output.exists() or output.is_symlink():
        raise FileExistsError('atlas output already exists')
    columns = min(8, m['frames'])
    rows = (m['frames'] + columns - 1) // columns
    im = Image.new('RGBA', (columns * m['width'], rows * m['height']))
    for i in range(m['frames']):
        with Image.open(frame_path(root, i), formats=['PNG']) as frame:
            im.paste(frame, ((i % columns) * m['width'], (i // columns) * m['height']))
    with output.open('xb') as stream:
        im.save(stream, format='PNG')
    return {'columns': columns, 'rows': rows, 'width': im.width, 'height': im.height, 'frame_width': m['width'], 'frame_height': m['height']}
