import fs from "fs";

const lines = fs.readFileSync("input.txt.txt")
  .toString()
  .trim()
  .split('\n')

const lefts: number[] = []
const rights: number[] = []

lines.forEach((line) => {
  const [left, right] = line.split('   ')
  lefts.push(parseInt(left, 10))
  rights.push(parseInt(right, 10))
})

lefts.sort((a, z) => a - z)
rights.sort((a, z) => a - z)

let totalDistance = 0
while (lefts.length > 0 && rights.length > 0) {
  totalDistance += Math.abs(lefts.shift()! - rights.shift()!)
}

console.log(totalDistance)