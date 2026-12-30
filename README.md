# CSV column count

A Node.js 22 program that reads a UTF-8 text file of CSV lines and writes
one integer per line: the number of CSV fields on that line.

## How it works

The program scans the whole file in a single pass, following the brief's
scanner exactly:

- A line ends at LF and nowhere else; the in-quotes flag resets at the start
  of every line.
- A double-quote toggles the in-quotes flag — except a double-quote
  immediately followed by another double-quote while inside quotes, which
  consumes both as one literal quote and leaves the flag on.
- A comma while the flag is off ends the current field and starts the next
  one; a comma while the flag is on is part of the field.
- The field count of a line is one more than its outside-quote commas; an
  empty line has one field (the empty field).

Only the comma (U+002C) and the double-quote (U+0022) mean anything.
Backslashes escape nothing, single quotes and backticks quote nothing, and
commas and quotation marks from other scripts, control characters, emoji and
a byte-order mark are ordinary characters inside a field.

For each input line, in order, the program writes the field count as a plain
decimal integer followed by LF.

## Running it

The program reads the single `.in` file in the input directory
(`MAKEFUN_INPUT_DIR`, default `/input`) and writes `<id>.out` to the output
directory (`MAKEFUN_OUTPUT_DIR`, default `/output`):

```sh
node main.ts
```

It uses only the Node.js standard library.

## make.fun

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/masaji129980-crypto/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78-entry/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/masaji129980-crypto/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78-entry/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

This entry was built for the [make.fun bounty](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78).
