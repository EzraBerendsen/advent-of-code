<?php

$data = file_get_contents("input.txt");
$lines = explode(PHP_EOL, $data);
$grid = array_map(function($line) {
    return str_split($line);
}, $lines);

$row = 1;
$col = 3;

$total = 0;
while ($row < count($grid) && $col < count($grid[$row])) {
    if ($grid[$row][$col] === '#') {
        $total += 1;
    }
    $row += 1;
    $col += 3;
    $col = $col % count($grid[0]);
}

echo $total . PHP_EOL;
