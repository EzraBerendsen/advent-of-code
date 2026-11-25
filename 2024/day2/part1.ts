import * as fs from "node:fs/promises"

const fileName = "input.txt"

try {
  const rawInput = await fs.readFile("input.txt", { encoding: "utf-8" })
  const input = rawInput.trim()

  let safe = 0

  outer: for (const line of input.split("\n")) {
    const numberLine = line.split(" ").map((n) => parseInt(n, 10))

    let isDecreasing = false
    if (numberLine.length > 1) {
      isDecreasing = numberLine[0] > numberLine[1]
    }

    for (let i = 0; i < numberLine.length; ++i) {
      if (numberLine[i - 1] < numberLine[i] && isDecreasing) {
        continue outer
      }

      if (numberLine[i - 1] > numberLine[i] && !isDecreasing) {
        continue outer
      }

      const diff = Math.abs(numberLine[i - 1] - numberLine[i])
      if (diff < 1 || diff > 3) {
        continue outer
      }
    }

    safe += 1

    console.log("Safe", line)
  }

  console.log(`Total safe: ${safe}`)
} catch (e) {
  console.error(`ERROR: Could not open file ${fileName}: ${e}`)
}
