path = "test-input.txt"

with open(path) as f:
    lines = f.read()
    lines = lines[: len(lines) - 1]
    lines = lines.splitlines()

    nums = []

    # for line in lines:
    #     longest = line[0] + line[1]
    #     longest = int(longest)
    #     for i in range(len(line)):
    #         for j in range(i + 1, len(line)):
    #             test = line[i] + line[j]
    #             test = int(test)

    #             if test > longest:
    #                 longest = test

    #     nums.append(longest)

    # 987654321111111
    for line in lines:
        line_len = len(line)

    print(sum(nums))
