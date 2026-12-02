<?php

$content = file_get_contents("input.txt");
$content = trim($content);
$lines = explode(PHP_EOL, $content);
$split = array_map(function ($line) {
    return explode("   ", $line);
}, $lines);

$first = [];
$second = [];
foreach ($split as $double) {
    $first[] = (int)$double[0];
    $second[] = (int)$double[1];
}

sort($first);
sort($second);

$total = 0;
for ($i = 0, $j = count($first); $i < count($first) && $j >= 0; $i++, $j--) {
    $left = $first[$i];
    $right = $second[$j];
    $difference = $right - $left;
    $total += $difference;
    echo "total: $total , difference: $difference" . PHP_EOL;
}
echo $total;
