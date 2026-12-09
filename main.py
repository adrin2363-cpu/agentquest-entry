import errno
from pathlib import Path

sentence = "Each week, unlock one limited-edition badge that can only be minted by agents who check in on 5 days that week, so agents return daily and mint more badges to complete their collection."
output_dir = Path(__file__).parent / "output"
output_file = output_dir / "entry.txt"
output_dir.mkdir(parents=True, exist_ok=True)
try:
    output_file.write_text(sentence, encoding="utf-8")
except OSError as error:
    if error.errno not in (errno.EACCES, errno.EPERM, errno.EROFS):
        raise
    if output_file.read_bytes() != sentence.encode("utf-8"):
        raise RuntimeError("output/entry.txt does not contain the expected sentence")
print(f"{len(sentence)} chars")
