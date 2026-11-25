import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Predicate;

/** Dependency-free checks for {@link Passport}; run with {@code java PassportTest}. */
public final class PassportTest {

    /** Example batch from the puzzle (same as {@code test-input.txt}). */
    private static final String EXAMPLE_BATCH = """
            ecl:gry pid:860033327 eyr:2020 hcl:#fffffd
            byr:1937 iyr:2017 cid:147 hgt:183cm

            iyr:2013 ecl:amb cid:350 eyr:2023 pid:028048884
            hcl:#cfa07d byr:1929

            hcl:#ae17e1 iyr:2013
            eyr:2024
            ecl:brn pid:760753108 byr:1931
            hgt:179cm

            hcl:#cfa07d eyr:2025 pid:166559648
            iyr:2011 ecl:brn hgt:59in
            """;

    /** Official part 2 example: every passport here is invalid. */
    private static final String INVALID_BATCH = """
            eyr:1972 cid:100
            hcl:#18171d ecl:amb hgt:170 pid:186cm iyr:2018 byr:1926

            iyr:2019
            hcl:#602927 eyr:1967 hgt:170cm
            ecl:grn pid:012533040 byr:1946

            hcl:dab227 iyr:2012
            ecl:brn hgt:182cm pid:021572410 eyr:2020 byr:1992 cid:277

            hgt:59cm ecl:zzz
            eyr:2038 hcl:74454a iyr:2023
            pid:3556412378 byr:2007
            """;

    /** Official part 2 example: every passport here is valid. */
    private static final String VALID_BATCH = """
            pid:087499704 hgt:74in ecl:grn iyr:2012 eyr:2030 byr:1980
            hcl:#623a2f

            eyr:2029 ecl:blu cid:129 byr:1989
            iyr:2014 pid:896056539 hcl:#a97842 hgt:165cm

            hcl:#888785
            hgt:164cm byr:2001 iyr:2015 cid:88
            pid:545766238 ecl:hzl
            eyr:2022

            iyr:2010 hgt:158cm hcl:#b6652a ecl:blu byr:1944 eyr:2021 pid:093154719
            """;

    private static final Map<String, String> VALID_FIELDS = Map.of(
            "byr", "1980",
            "iyr", "2012",
            "eyr", "2030",
            "hgt", "74in",
            "hcl", "#623a2f",
            "ecl", "grn",
            "pid", "087499704");

    private record Case(String field, String value, boolean valid) {}

    private static int failures;

    public static void main(String[] args) {
        List<Passport> example = Passport.parseAll(EXAMPLE_BATCH);

        check("example batch has four passports", 4, example.size());
        check("first passport eye color", "gry", example.get(0).fields().get("ecl"));
        check("CRLF line endings are handled", 4, Passport.parseAll(EXAMPLE_BATCH.replace("\n", "\r\n")).size());
        check("trailing blank lines are handled", 4, Passport.parseAll(EXAMPLE_BATCH + "\n\n").size());

        check("part 1 on example batch", 2L, count(example, Passport::hasRequiredFields));
        check("part 2 on example batch", 2L, count(example, Passport::isValid));

        check("part 2 rejects official invalid batch", 0L, count(Passport.parseAll(INVALID_BATCH), Passport::isValid));
        check("part 2 accepts official valid batch", 4L, count(Passport.parseAll(VALID_BATCH), Passport::isValid));

        check("cid is optional", true, new Passport(VALID_FIELDS).isValid());
        check("arbitrary cid is ignored", true, isValidWith("cid", "anything"));

        for (Case testCase : List.of(
                new Case("byr", "1920", true),
                new Case("byr", "2002", true),
                new Case("byr", "1919", false),
                new Case("byr", "2003", false),
                new Case("byr", "200", false),
                new Case("iyr", "2010", true),
                new Case("iyr", "2020", true),
                new Case("iyr", "2021", false),
                new Case("eyr", "2020", true),
                new Case("eyr", "2030", true),
                new Case("eyr", "2031", false),
                new Case("hgt", "59in", true),
                new Case("hgt", "60in", true),
                new Case("hgt", "76in", true),
                new Case("hgt", "150cm", true),
                new Case("hgt", "190cm", true),
                new Case("hgt", "193cm", true),
                new Case("hgt", "58in", false),
                new Case("hgt", "77in", false),
                new Case("hgt", "149cm", false),
                new Case("hgt", "194cm", false),
                new Case("hgt", "190in", false),
                new Case("hgt", "190", false),
                new Case("hcl", "#123abc", true),
                new Case("hcl", "#123abz", false),
                new Case("hcl", "123abc", false),
                new Case("hcl", "#123abcd", false),
                new Case("ecl", "brn", true),
                new Case("ecl", "wat", false),
                new Case("pid", "000000001", true),
                new Case("pid", "0123456789", false),
                new Case("pid", "12345678", false))) {
            check(
                    "field " + testCase.field() + "=" + testCase.value(),
                    testCase.valid(),
                    isValidWith(testCase.field(), testCase.value()));
        }

        if (failures > 0) {
            System.err.printf("%d check(s) failed%n", failures);
            System.exit(1);
        }
        System.out.println("All checks passed.");
    }

    private static long count(List<Passport> passports, Predicate<Passport> rule) {
        return passports.stream().filter(rule).count();
    }

    private static boolean isValidWith(String field, String value) {
        Map<String, String> fields = new HashMap<>(VALID_FIELDS);
        fields.put(field, value);
        return new Passport(Map.copyOf(fields)).isValid();
    }

    private static void check(String name, Object expected, Object actual) {
        if (!expected.equals(actual)) {
            failures++;
            System.err.printf("FAIL %s: expected %s but was %s%n", name, expected, actual);
        }
    }
}
