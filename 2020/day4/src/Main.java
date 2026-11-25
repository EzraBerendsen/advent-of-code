import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.NoSuchFileException;
import java.nio.file.Path;
import java.util.List;

/** Advent of Code 2020, day 4: passport processing. */
public final class Main {

    private static final Path DEFAULT_INPUT = Path.of("input.txt");

    public static void main(String[] args) {
        Path input = args.length > 0 ? Path.of(args[0]) : DEFAULT_INPUT;

        try {
            List<Passport> passports = Passport.parseAll(Files.readString(input));

            long part1 = passports.stream().filter(Passport::hasRequiredFields).count();
            long part2 = passports.stream().filter(Passport::isValid).count();

            System.out.printf("Part 1: %d%nPart 2: %d%n", part1, part2);
        } catch (NoSuchFileException e) {
            System.err.printf("Input file not found: %s%n", input);
            System.err.println("Pass a path, e.g. java Main test-input.txt");
            System.exit(1);
        } catch (IOException e) {
            System.err.printf("Could not read %s: %s%n", input, e);
            System.exit(1);
        }
    }
}
