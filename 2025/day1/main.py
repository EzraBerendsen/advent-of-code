input_file = open("./input.txt")

dial = 50
count = 0

for line in input_file:
    direction = line[0]
    num = int(line[1:])

    if direction == "R":
        count += (dial + num) // 100
        dial = (dial + num) % 100

    else:
        distance_to_zero = dial if dial != 0 else 100

        if num >= distance_to_zero:
            count += 1 + (num - distance_to_zero) // 100

        dial = (dial - num) % 100

print(count)