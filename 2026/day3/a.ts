const data = await Bun.file("./input.txt").text()
const grid = data
  .trim()
  .split("\n")
  .map((x) => x.split(""))

function findSquare(row: number, col: number) {
  if (row >= grid.length - 1 || col >= grid[row].length - 1) {
    return 0
  }

  let found = 0
  let step = 1
  while (row + step < grid.length && col + step < grid[row].length) {
    if (
      [
        grid[row][col + step],
        grid[row + step][col],
        grid[row + step][col + step],
      ].every((x) => x === "#")
    ) {
      found += 1
    }
    step += 1
  }

  return found
}

let total = 0
for (let row = 0; row < grid.length; row++) {
  for (let col = 0; col < grid[row].length; col++) {
    if (grid[row][col] === "#") {
      total += findSquare(row, col)
    }
  }
}

console.log(total)
