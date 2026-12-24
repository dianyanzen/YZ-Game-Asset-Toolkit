"""Install a reviewed portable ZIP into a new folder; never execute its contents."""
import hashlib
from pathlib import Path, PurePosixPath
import re
import shutil
import stat
import zipfile

MAX_FILES = 20000
MAX_BYTES = 4 * 1024**3
RESERVED = re.compile(r'^(CON|PRN|AUX|NUL|COM[1-9]|LPT[1-9])(?:\.|$)', re.I)


def install_zip(archive, destination, expected_sha256, *, approved=False):
    if not approved or not re.fullmatch(r'[a-f0-9]{64}', expected_sha256):
        raise ValueError('Reviewed package and explicit approval required')
    destination = Path(destination)
    with Path(archive).open('rb') as source:
        digest = hashlib.file_digest(source, 'sha256').hexdigest()
        if digest != expected_sha256:
            raise ValueError('Package checksum mismatch')
        source.seek(0)
        with zipfile.ZipFile(source) as z:
            infos = z.infolist()
            if len(infos) > MAX_FILES or sum(i.file_size for i in infos) > MAX_BYTES:
                raise ValueError('Package exceeds extraction budget')
            paths = {}
            for i in infos:
                if i.orig_filename != i.filename:
                    raise ValueError('Unsafe archive path')
                name = i.filename.rstrip('/')
                parts = name.split('/')
                if not name or any(not p or p in ('.', '..') or p[-1] in '. ' or RESERVED.match(p) or re.search(r'[<>:"\\|?*\x00-\x1f]', p) for p in parts):
                    raise ValueError('Unsafe archive path')
                mode = (i.external_attr >> 16) & 0xffff
                if stat.S_IFMT(mode) not in (0, stat.S_IFREG, stat.S_IFDIR):
                    raise ValueError('Unsupported archive entry type')
                if i.flag_bits & 1:
                    raise ValueError('Encrypted entries not supported')
                key = name.casefold()
                if key in paths:
                    raise ValueError('Duplicate archive path')
                paths[key] = i.is_dir()
            for name in paths:
                parents = PurePosixPath(name).parents
                if any(str(p) in paths and not paths[str(p)] for p in parents):
                    raise ValueError('Archive file/directory collision')
            if shutil.disk_usage(destination.parent).free < sum(i.file_size for i in infos):
                raise ValueError('Insufficient free storage')
            destination.mkdir(exist_ok=False)
            for i in infos:
                target = destination.joinpath(*i.filename.rstrip('/').split('/'))
                if i.is_dir():
                    target.mkdir(parents=True, exist_ok=True)
                else:
                    target.parent.mkdir(parents=True, exist_ok=True)
                    with z.open(i) as src, target.open('xb') as out:
                        shutil.copyfileobj(src, out, length=1024*1024)
    return destination
