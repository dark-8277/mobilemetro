from hashlib import sha256
from pathlib import Path
from zipfile import ZIP_STORED, ZipFile

version = "1.4.7"
root = Path(__file__).resolve().parent
release = root.parent / "release"
dist = root / "dist"
dist.mkdir(exist_ok=True)

for ext in ("aab", "apk"):
    name = f"LiveMetro-{version}.{ext}"
    src = release / name
    target = dist / f"LiveMetro-{version}-{ext}.zip"
    original = src.read_bytes()
    with ZipFile(target, "w", compression=ZIP_STORED) as archive:
        archive.write(src, arcname=name)
    with ZipFile(target) as archive:
        assert archive.namelist() == [name]
        assert archive.getinfo(name).compress_type == ZIP_STORED
        assert archive.read(name) == original
    print(name, len(original), sha256(original).hexdigest())
