"""Build a deterministic portable browser edition; no dependencies beyond Python."""
import argparse
import hashlib
from pathlib import Path
import zipfile

ROOT = Path(__file__).resolve().parents[1]


def build(destination, root=ROOT):
    destination = Path(destination)
    # Explicit output; never overwrite user files.
    files = {
        "LICENSE": (root / "LICENSE").read_bytes(),
        "NOTICE.md": (root / "NOTICE.md").read_bytes(),
        "OPEN-STUDIO.html": (root / "studio/index.html").read_bytes(),
        "INSTALL-IN-GAME.html": (root / "installer/index.html").read_bytes(),
        "START-HERE.txt": (
            "Extract this ZIP. Double-click OPEN-STUDIO.html to create sprites.\n"
            "Open INSTALL-IN-GAME.html to add the Studio to an existing game.\n"
            "No CMD, Python, Node or account is required for the HTML workflow.\n"
            "Use a compatible desktop browser; do not disable browser security.\n"
            "Experimental developer preview. Engine import is still manual.\n"
        ).encode(),
    }
    files["SHA256SUMS.txt"] = "".join(
        f"{hashlib.sha256(data).hexdigest()}  {name}\n"
        for name, data in sorted(files.items())
    ).encode()
    with zipfile.ZipFile(destination, "x", compression=zipfile.ZIP_DEFLATED) as archive:
        for name, data in sorted(files.items()):
            info = zipfile.ZipInfo(name, date_time=(2020, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            archive.writestr(info, data)
    return destination


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("destination")
    args = parser.parse_args()
    print(build(args.destination))
