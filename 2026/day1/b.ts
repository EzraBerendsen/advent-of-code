import fs from "node:fs/promises"

const file = await fs.readFile("./input.txt")
const data = file.toString().trim().split('\n')
const mp: Record<string, number> = {}

data.forEach((num) => {
  if (num in mp) {
    mp[num] += 1
  } else {
    mp[num] = 1
  }
})

const sortedEntries = Object.entries(mp).sort((a, b) => {
  return a[1] - b[1];
})

const result = sortedEntries.slice(0, 3).reduce((acc, curr) => {
  return acc * parseInt(curr[0], 10)
}, 1)

console.log(result)
