import { readFile } from 'node:fs/promises';
import path from 'node:path';

const filename = "input.txt"

let result = 0;

const invalids = []

const lines = await readFile(path.join(path.dirname('.'), filename), { encoding: "utf-8" });
lines.slice(0, lines.length - 1).split(',').forEach((line) => {
  let [start, end] = line.split('-');
  [start, end] = [parseInt(start, 10), parseInt(end, 10)]

  $i: for (let i = start; i <= end; ++i) {
    // "111"
    // "4444"
    // "544445"
    const numStr = (i).toString()

    if (/^(\d+)\1+$/.test(numStr)) {
      invalids.push(i)
    }

    result += i;
  }
})

result = invalids.reduce((acc,curr) => acc + curr, 0)

console.log(result)
