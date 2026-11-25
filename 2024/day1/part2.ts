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

let totalDistance = 0
lefts.forEach((left) => {
  let calc = 0
  rights.forEach((right) => {
    if (left == right) calc++
  })

  totalDistance += (left * calc)
})

console.log(totalDistance)