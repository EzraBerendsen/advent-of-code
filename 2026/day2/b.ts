import fs from "node:fs/promises"

const file = await fs.readFile("./input.txt")
const data = file.toString().trim().split("")
const modifiedData = [...data]

function calculateDistanceToLetter(current: string, target: string) {
  const tape = "roygbv"

  if (current === target) return 6

  const startIdx = tape.indexOf(current)
  const endIdx = tape.indexOf(target)

  if (endIdx < startIdx) return 6 - (startIdx - endIdx)

  return endIdx - startIdx
}

let program_index = 0
let program = ""

while (program.length !== data.length) {
  const choices: Set<string> = new Set()
  console.log(modifiedData)
  for (let i = 0; i < modifiedData.length; i++) {
    choices.add(modifiedData[i])
  }
  console.log("choices = ", choices)
  let letDist: any = {}
  for (const choice of choices) {
    letDist[choice] = calculateDistanceToLetter(program_index === 0 ? "r" : program[program_index - 1], choice)
  }
  console.log(letDist)
  letDist = Object.entries(letDist)
  letDist.sort((a, b) => b[1] - a[1])
  program += letDist[0][0]

  const modIdx = modifiedData.indexOf(letDist[0][0])
  console.log(`letDist[0][0] = ${letDist[0][0]}, program_index = ${program_index}, modIdx = ${modIdx}`)
  modifiedData.splice(modIdx, 1)

  program_index += 1
  console.log()
}

console.log(program)

const tape = "roygbv"

let tape_index = 0
let total_distance = 0
for (const letter of program) {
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

console.log()
console.log('total_distance:')
console.log(total_distance)
