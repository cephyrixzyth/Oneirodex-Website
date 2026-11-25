"""Check the website's local files against its immutable Oneirodex product revision."""
import argparse
import json
import math
import re
import subprocess
import tempfile
from pathlib import Path


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("product_repo", type=Path, help="Oneirodex product Git checkout")
    args = parser.parse_args()
    site = Path(__file__).resolve().parents[1]
    html = (site / "index.html").read_text()
    config_json = re.search(r'<script type="application/json" id="demo-config">([^<]+)</script>', html)
    revision = json.loads(config_json.group(1))["productRevision"]
    if not re.fullmatch(r"[a-f0-9]{40}", revision):
        raise ValueError("The product revision must be an immutable Git commit.")

    def product_file(filename):
        return subprocess.check_output(["git", "-C", args.product_repo, "show", f"{revision}:{filename}"])

    records = json.loads((site / "assets/videos.json").read_text())
    names = set()
    media = "docs/media/video/howto/"
    with tempfile.TemporaryDirectory() as temp:
        movie = Path(temp) / "release.mp4"
        for clip in records:
            name = clip["name"]
            if name in names or not clip["transcript"] or not product_file(clip["guide"]):
                raise ValueError(f"{name}: duplicate clip, empty transcript or missing guide")
            names.add(name)
            caption = product_file(media + clip["vtt"])
            if b"-->" not in caption or (site / "assets/captions" / clip["vtt"]).read_bytes() != caption:
                raise ValueError(f"{name}: captions differ from the pinned release")
            poster = site / "assets/posters" / f"poster-{name}.png"
            if poster.read_bytes() != product_file(media + clip["poster"]):
                raise ValueError(f"{name}: poster differs from the pinned release")
            movie.write_bytes(product_file(media + clip["file"]))
            duration = subprocess.check_output([
                "ffprobe", "-v", "error", "-show_entries", "format=duration",
                "-of", "csv=p=0", movie,
            ], text=True)
            if math.floor(float(duration) + 0.5) != clip["seconds"]:
                raise ValueError(f"{name}: duration differs from the measured movie")
    print(f"Verified {len(names)} walkthroughs at product revision {revision}.")


if __name__ == "__main__":
    main()
