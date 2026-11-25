<?php

$data = file_get_contents("input.txt");
$lines = explode(PHP_EOL, $data);
$grid = array_map(function($line) {
    return str_split($line);
}, $lines);

function traverse($right, $down) {
    global $grid;
    $row = $down;
    $col = $right;

    $total = 0;
    while ($row < count($grid) && $col < count($grid[$row])) {
        if ($grid[$row][$col] === '#') {
            $total += 1;
        }
        $row += $down;
        $col += $right;
        $col = $col % count($grid[0]);
    }

    return $total;
}

/* Right 1, down 1. */
/* Right 3, down 1. (This is the slope you already checked.) */
/* Right 5, down 1. */
/* Right 7, down 1. */
/* Right 1, down 2. */
$t1 = traverse(1,1);
$t2 = traverse(3,1);
$t3 = traverse(5,1);
$t4 = traverse(7,1);
$t5 = traverse(1,2);

$total = array_reduce([$t1, $t2, $t3, $t4, $t5], function ($acc, $curr) {
    return $acc * $curr;
}, 1);
echo $total . PHP_EOL;
