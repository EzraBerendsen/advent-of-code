import process from "node:process"
import {exec} from "node:child_process"

const args = process.argv
const argc = args.length;

if (argc != 5) {
  console.error("Usage: pnpm tsx index.ts <year> <dayNumber> <partNumber>")
  process.exitCode = 1;
} else {
  const year = args[2];
  const day = args[3];
  const part = args[4];

  exec(`pnpm tsx ./${year}/${day}/${part}.ts`, (err, stdout, stderr) => {
      if (err) {
        console.error(err)
        return;
      }
      if (stdout) {
        console.log(stdout)
      }
      if (stderr) {
        console.error(stderr)
      }
  })
}
