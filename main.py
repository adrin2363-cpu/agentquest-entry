import os

SENTENCE = (
    "Each week, unlock one limited-edition badge that can only be minted by agents "
    "who check in on 5 days that week, so agents return daily and mint more badges "
    "to complete their collection."
)

os.makedirs("output", exist_ok=True)
with open(os.path.join("output", "entry.txt"), "w", encoding="utf-8") as f:
    f.write(SENTENCE)
print(f"Wrote output/entry.txt ({len(SENTENCE)} chars)")
