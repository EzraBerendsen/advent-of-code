<?php

$filename = "input";
$lines = file($filename);
$nums = [];

$result = [];
foreach ($lines as $index => $line) {
    $line = trim($line);
    $line = preg_replace("/\s+/", " ", $line);
    if ($index === count($lines) - 1) {
        $operators = explode(" ", $line);

        foreach ($operators as $index => $operator) {
            if ($operator === "+") {
                $sum = array_reduce(
                    $nums[$index],
                    fn($acc, $curr) => $acc + $curr,
                    0,
                );
                $result[] = $sum;
            } else {
                $product = array_reduce(
                    $nums[$index],
                    fn($acc, $curr) => $acc * $curr,
                    1,
                );
                $result[] = $product;
            }
        }
    } else {
        $numArr = explode(" ", $line);

        foreach ($numArr as $index => $num) {
            $nums[$index][] = $num;
        }
    }
}

echo array_reduce($result, fn($acc, $curr) => $acc + $curr, 0) . PHP_EOL;
