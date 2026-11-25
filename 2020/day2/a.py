from pathlib import Path
from collections import Counter

total = 0
lines = Path('input.txt').read_text()
for line in lines.splitlines():
    req, pwd = line.split(':')
    rangee, letter = req.split(' ')
    mi,ma = rangee.split('-')
    mi,ma = int(mi), int(ma)

    wm = Counter(pwd)
    t = wm[letter]
    if mi <= t <= ma:
        total += 1

print(total)

