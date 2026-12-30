// CSV column count — counts the fields of each line of a CSV text file.
//
// Scanner (exactly as the brief defines it):
//   * a line ends at LF and nowhere else; the flag resets at every line;
//   * a double-quote toggles the in-quotes flag, EXCEPT a double-quote
//     immediately followed by another double-quote while inside quotes,
//     which consumes both as one literal quote and leaves the flag on;
//   * a comma while the flag is off ends the current field and starts the
//     next one; a comma while the flag is on is part of the field.
//   * the field count of a line is one more than its outside-quote commas;
//     an empty line has one field.
// Only U+002C (comma) and U+0022 (double-quote) mean anything; every other
// character — backslashes, single quotes, tabs, other scripts' commas and
// quotation marks, control characters, emoji, a byte-order mark — is just
// part of a field.
//
// The program reads the single .in file in the input directory
// (MAKEFUN_INPUT_DIR, else /input) and writes one decimal integer per line,
// each followed by LF, to <id>.out in the output directory
// (MAKEFUN_OUTPUT_DIR, else /output).

const fs = require("node:fs");
const path = require("node:path");

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  const names = fs
    .readdirSync(inputDir)
    .filter((n) => n.endsWith(".in"))
    .sort();
  if (names.length === 0) {
    throw new Error(`no .in file found in ${inputDir}`);
  }
  const name = names[0];
  const id = name.slice(0, -".in".length);
  const text = fs.readFileSync(path.join(inputDir, name), "utf8");

  // One pass over the whole file: a line ends at LF and nowhere else, and
  // the in-quotes flag resets at every line end. The trailing LF ends the
  // last line; no further line follows it. A file whose last line is empty
  // ends in two LFs, which this handles naturally (the second LF ends the
  // empty line). Scanning the whole text at once avoids building one
  // substring per line, which matters at 500,000 lines / 12,000,000 bytes.
  const out: string[] = [];
  let fields = 1;
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    if (c === 0x0a) {
      // LF: end of line.
      out.push(String(fields));
      fields = 1;
      inQuotes = false;
    } else if (c === 0x22) {
      // Double-quote.
      if (inQuotes && text.charCodeAt(i + 1) === 0x22) {
        i++; // doubled quote: one literal quote, flag stays on
      } else {
        inQuotes = !inQuotes;
      }
    } else if (c === 0x2c && !inQuotes) {
      fields++;
    }
  }
  // Defensive only: the brief guarantees a trailing LF, but a file without
  // one still has a last line to report.
  if (text.length > 0 && !text.endsWith("\n")) {
    out.push(String(fields));
  }

  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(path.join(outputDir, id + ".out"), out.join("\n") + "\n");
}

main();
