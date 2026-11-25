import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Predicate;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Stream;

/**
 * Advent of Code 2020, day 4: a passport is a set of {@code key:value} fields;
 * this record also owns the rules that decide whether a passport is valid.
 */
public record Passport(Map<String, String> fields) {

    /** Fields every passport must have; {@code cid} is optional. */
    private static final Set<String> REQUIRED_FIELDS =
            Set.of("byr", "iyr", "eyr", "hgt", "hcl", "ecl", "pid");

    private static final Pattern YEAR = Pattern.compile("\\d{4}");
    private static final Pattern HEIGHT = Pattern.compile("(\\d+)(cm|in)");
    private static final Pattern HAIR_COLOR = Pattern.compile("#[0-9a-f]{6}");
    private static final Pattern PASSPORT_ID = Pattern.compile("\\d{9}");
    private static final Set<String> EYE_COLORS =
            Set.of("amb", "blu", "brn", "gry", "grn", "hzl", "oth");

    /** Part 2 rules, one per required field. */
    private static final Map<String, Predicate<String>> RULES = Map.of(
            "byr", yearBetween(1920, 2002),
            "iyr", yearBetween(2010, 2020),
            "eyr", yearBetween(2020, 2030),
            "hgt", Passport::isValidHeight,
            "hcl", value -> HAIR_COLOR.matcher(value).matches(),
            "ecl", EYE_COLORS::contains,
            "pid", value -> PASSPORT_ID.matcher(value).matches());

    /** Parse a batch file into one passport per blank-line separated block. */
    public static List<Passport> parseAll(String batchFile) {
        String normalized = batchFile.replace("\r\n", "\n").replace('\r', '\n').strip();
        return Stream.of(normalized.split("\n[ \t]*\n"))
                .filter(block -> !block.isBlank())
                .map(Passport::parse)
                .toList();
    }

    /** Part 1: all required fields are present. */
    public boolean hasRequiredFields() {
        return fields.keySet().containsAll(REQUIRED_FIELDS);
    }

    /** Part 2: all required fields are present and hold a valid value. */
    public boolean isValid() {
        return hasRequiredFields()
                && REQUIRED_FIELDS.stream()
                        .allMatch(field -> RULES.get(field).test(fields.get(field)));
    }

    private static Passport parse(String block) {
        Map<String, String> parsed = new HashMap<>();
        for (String field : block.strip().split("\\s+")) {
            int separator = field.indexOf(':');
            parsed.put(field.substring(0, separator), field.substring(separator + 1));
        }
        return new Passport(Map.copyOf(parsed));
    }

    private static Predicate<String> yearBetween(int min, int max) {
        return value -> {
            if (!YEAR.matcher(value).matches()) {
                return false;
            }
            int year = Integer.parseInt(value);
            return year >= min && year <= max;
        };
    }

    private static boolean isValidHeight(String value) {
        Matcher matcher = HEIGHT.matcher(value);
        if (!matcher.matches()) {
            return false;
        }
        int height = Integer.parseInt(matcher.group(1));
        return switch (matcher.group(2)) {
            case "cm" -> height >= 150 && height <= 193;
            case "in" -> height >= 59 && height <= 76;
            default -> false;
        };
    }
}
