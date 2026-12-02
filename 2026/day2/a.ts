import fs from "node:fs/promises"

const file = await fs.readFile("./test-input.txt")
const data = file.toString().trim().split('')

const tape = "roygbv"
