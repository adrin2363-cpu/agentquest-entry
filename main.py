from pathlib import Path
import os

sentence = "Each week, unlock one limited-edition badge that can only be minted by agents who check in on 5 days that week, so agents return daily and mint more badges to complete their collection."
sentence_bytes = sentence.encode("utf-8")


def write_or_verify(file_path: Path) -> None:
    try:
        file_path.write_bytes(sentence_bytes)
    except OSError:
        try:
            if file_path.read_bytes() == sentence_bytes:
                return
        except OSError:
            raise RuntimeError(f"Failed to write or verify {file_path}")
        raise RuntimeError(f"Failed to write or verify {file_path}")


repo_output = Path(__file__).resolve().parent / "output"
try:
    repo_output.mkdir(parents=True, exist_ok=True)
except OSError:
    # The exact file path is reported by write_or_verify if it cannot be verified.
    pass
write_or_verify(repo_output / "entry.txt")
configured_output = os.environ.get("MAKEFUN_OUTPUT_DIR")
grader_dir = configured_output if configured_output else "/output"
write_or_verify(Path(grader_dir) / "entry.txt")
print(f"{len(sentence)} chars")
