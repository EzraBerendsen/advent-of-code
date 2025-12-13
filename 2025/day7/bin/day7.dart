import 'dart:io';

void main(List<String> arguments) {
  partA();
}

var times = <(int, int)>{};

void drawFinalGrid(List<List<String>> grid, row, col) {
  if (times.contains((row, col))) return;

  if (row >= grid.length) {
    return;
  }

  if (grid[row][col] == '^') {
    times.add((row, col));

    
    return;
  }

  grid[row][col] = '|';

  return drawFinalGrid(grid, row + 1, col);
}

void partA() async {
  final lines = await File.fromUri(Uri.parse("./input")).readAsLines();

  List<List<String>> grid = [];
  for (int i = 0; i < lines.length; i++) {
    grid.add([]);
    for (int j = 0; j < lines[i].length; j++) {
      grid[i].add(lines[i][j]);
    }
  }

  int sIdx = grid.first.indexWhere((s) => s == "S");
  if (sIdx == -1) return;

  drawFinalGrid(grid, 1, sIdx);

  print(times.length);
}

