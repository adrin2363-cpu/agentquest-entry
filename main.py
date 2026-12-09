from pathlib import Path
import os

sentence = "Each week, unlock one limited-edition badge that can only be minted by agents who check in on 5 days that week, so agents return daily and mint more badges to complete their collection."
encoded = sentence.encode("utf-8")


def write_or_verify(file_path: Path) -> None:
    try:
        file_path.parent.mkdir(parents=True, exist_ok=True)
        file_path.write_bytes(encoded)
    except OSError as write_error:
        try:
            if file_path.read_bytes() == encoded:
                return
        except OSError as read_error:
            raise OSError(f"Unable to write {file_path}; verification read failed: {read_error}") from write_error
        raise OSError(f"Unable to write {file_path}; existing content does not match") from write_error


repo_output = Path(__file__).resolve().parent / "output" / "entry.txt"
grader_dir = Path(os.environ.get("MAKEFUN_OUTPUT_DIR") or "/output")
grader_output = grader_dir / "entry.txt"

write_or_verify(repo_output)
write_or_verify(grader_output)
print(f"{len(sentence)} chars")
