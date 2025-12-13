import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

public class A {
    char[][] grid;

    public void solve() {
        try {
            List<String> lines = Files.readAllLines(Path.of("./input.txt"));
            this.grid = new char[lines.size()][lines.getFirst().length()];

            for (int row = 0; row < lines.size(); row++) {
                char[] line = lines.get(row).toCharArray();
                for (int col = 0; col < line.length; col++) {
                    grid[row][col] = line[col];
                }
            }
        } catch (IOException e) {
            throw new RuntimeException(e);
        }

        int result = 0;

        for (int row = 0; row < grid.length; row++) {
            for (int col = 0; col < grid[row].length; col++) {
                tooManyAdjacent(row, col);
            }
        }

        StringBuilder updatedGrid = new StringBuilder();
        for (int row = 0; row < grid.length; row++) {
            for (int col = 0; col < grid[row].length; col++) {
                tooManyAdjacent(row, col);

                updatedGrid.append(grid[row][col]);
            }
            if (row < grid.length - 1) {
                updatedGrid.append('\n');
            }
        }

        int total = 0;

        for (int row = 0; row < grid.length; row++) {
            for (int col = 0; col < grid[row].length; col++) {
                if (grid[row][col] == 'x') {
                    total += 1;
                }
            }
        }

        System.out.println(updatedGrid);
        System.out.println(total);
    }

    private void tooManyAdjacent(int currentRow, int currentCol) {
        char current = grid[currentRow][currentCol];
        if (current == '.') return;

        int count = 0;

        int rowStart = Math.max(0, currentRow - 1);
        int rowEnd = Math.min(grid.length - 1, currentRow + 1);

        for (int row = rowStart; row <= rowEnd; row++) {
            int colStart = Math.max(0, currentCol - 1);
            int colEnd = Math.min(grid[row].length - 1, currentCol + 1);

            for (int col = colStart; col <= colEnd; col++) {
                if (row == currentRow && col == currentCol) continue;
                if (grid[row][col] == '@' || grid[row][col] == 'x') {
                    count++;
                }
            }
        }

        if (current == '@' && count < 4) {
            grid[currentRow][currentCol] = 'x';
        }
    }
}
