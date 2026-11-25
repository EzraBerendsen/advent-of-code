const raw = `162,817,812
57,618,57
906,360,560
592,479,940
352,342,300
466,668,158
542,29,236
431,825,988
739,650,466
52,470,668
216,146,977
819,987,18
117,168,530
805,96,715
346,949,466
970,615,88
941,993,340
862,61,35
984,92,344
425,690,689`

function dist(a, b) {
  const [x1, y1, z1] = a
  const [x2, y2, z2] = b

  return (z1 - z2) ** 2 + (y1 - y2) ** 2 + (x1 - x2) ** 2
}

function connectedIndex(a, b) {
  const [x2, y2, z2] = b
  for (const bucket of a) {
    return bucket.findIndex(([x1, y1, z1]) => x1 === x2 && y1 === y2 && z1 === z2);
  }

  return -1
}

const boxes = raw
  .split("\n")
  .map((l) => l.split(",").map((t) => Number(t)))

const connected = []

for (let i = 0; i < boxes.length; i++) {
  let shortestDistance = Infinity
  let shortestDistanceIndex = -1
  for (let j = 0; j < boxes.length; j++) {
    if (i === j) continue

    const distance = dist(boxes[i], boxes[j])
    if (distance < shortestDistance) {
      shortestDistance = distance
      shortestDistanceIndex = j
    }
  }

  const currentInConnectedIndex = connectedIndex(connected, boxes[i])
  const shortestInConnectedIndex = connectedIndex(connected, boxes[shortestDistanceIndex])
  if (currentInConnectedIndex === -1 && shortestInConnectedIndex === -1) {
    connected.push([boxes[i], boxes[shortestDistanceIndex]])
  } else if (currentInConnectedIndex === -1 && shortestInConnectedIndex !== -1) {
    connected[shortestInConnectedIndex].push(boxes[i])
  } else if (currentInConnectedIndex !== -1 && shortestInConnectedIndex === -1) {
    connected[currentInConnectedIndex].push(boxes[shortestDistanceIndex])
  }
}

connected.forEach(b => console.log(b.length))
