import { readFile } from 'node:fs/promises';
import path from 'node:path';

const filename = "input.txt"

let result = 0;

const lines = await readFile(path.join(path.dirname('.'), filename), { encoding: "utf-8" });
lines.slice(0, lines.length - 1).split(',').forEach((line) => {
  let [start, end] = line.split('-');
  [start, end] = [parseInt(start, 10), parseInt(end, 10)]

  $i: for (let i = start; i <= end; ++i) {
    // "11"
    // "4444"
    // "544445"
    const numStr = (i).toString()
    const len = numStr.length;

    if (len % 2 != 0) {
      continue $i;
    }

    let first = 0;
    let second = len / 2;

    while (first < len / 2) {
      if (numStr[first] !== numStr[second]) {
        continue $i;
      }

      first += 1;
      second += 1;
    }

    result += i;
  }
})

console.log(result)
