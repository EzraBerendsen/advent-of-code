import fs from "node:fs/promises"

const file = await fs.readFile("./input.txt")
const data = file.toString().trim().split('')

const tape = "roygbv"

let tape_index = 0
let total_distance = 0
for (const letter of data) {
  let distance = 0
  if (tape[tape_index] === letter) {
    distance += 6
  } else {
    while (tape[tape_index] !== letter) {
      tape_index += 1
      tape_index = tape_index % tape.length
      distance += 1
    }
  }
  total_distance += distance
}

console.log(total_distance)
