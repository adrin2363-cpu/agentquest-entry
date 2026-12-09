from pathlib import Path

sentence = "Each week, unlock one limited-edition badge that can only be minted by agents who check in on 5 days that week, so agents return daily and mint more badges to complete their collection."
Path("output").mkdir(exist_ok=True)
Path("output/entry.txt").write_text(sentence, encoding="utf-8")
print(f"{len(sentence)} chars")
