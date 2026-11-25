import fs from "fs";

const cardMap = {
    'A': 100,
    'K': 90,
    'Q': 80,
    'J': 70,
    'T': 60,
    '9': 9,
    '8': 8,
    '7': 7,
    '6': 6,
    '5': 5,
    '4': 4,
    '3': 3,
    '2': 2,
} as const

const lines = fs.readFileSync("test.txt")
    .toString()
    .trim()
    .split('\n')

const duplicateBids = lines.map((line, index) => {
    const lineSplit = line.split(' ')
    const cards = lineSplit[0].split('')
    const bid = parseInt(lineSplit[1], 10)

    const duplicates: Record<string, number> = {}

    cards.forEach((card) => {
        if (duplicates[card]) {
            duplicates[card] += 1
        } else {
            duplicates[card] = 1
        }
    })

    return [duplicates, bid]
})
