import fs from "fs";

const lines = fs.readFileSync("input.txt.txt")
    .toString()
    .trim()
    .split('\n')

let seeds = lines[0]
    .split(': ')[1]
    .split(' ')
    .map(n => parseInt(n, 10))

const mappings: number[][][] = []


let index = 0
for (let i = 1; i < lines.length; i++) {
    if (lines[i].length > 0 && /\w+/.test(lines[i][0])) {
        let j = i + 1
        while (typeof lines[j] !== 'undefined' && /\d+/g.test(lines[j][0])) {
            if (typeof mappings[index] === 'undefined') {
                mappings.push([])
            }
            mappings[index].push(lines[j].split(' ').map(n => parseInt(n, 10)))

            j += 1
        }
        i = j

        index += 1
    }
}

mappings.forEach((mapping) => {
    const seedMap = new Map()
    mapping.forEach((numbers) => {
        const [desRangeStart, sourceRangeStart, rangeLength] = numbers

        console.log({rangeLength})
        for (let i = 0; i < rangeLength; i++) {
            seedMap.set(sourceRangeStart + i, i + desRangeStart)
        }
    })

    seeds = seeds.map((seed) => {
        if (!seedMap.has(seed)) {
            return seed
        }

        return seedMap.get(seed)
    })
})

console.log(Math.min(...seeds))