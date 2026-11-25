from pathlib import Path
from collections import Counter

total = 0
lines = Path('input.txt').read_text()
for line in lines.splitlines():
    req, pwd = line.split(':')
    rangee, letter = req.split(' ')
    mi,ma = rangee.split('-')
    mi,ma = int(mi), int(ma)

    if (pwd[mi] == letter and pwd[ma] != letter) or (pwd[mi] != letter and pwd[ma] == letter):
        total += 1

print(total)

