import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_FILE = "entry.txt";

const text = `Thank you for reading the faltering one twice.

The first time, it stumbled —
reached for a word and missed.
Anyone would have left it there.

You went back instead. Past your own hour,
you read it again, more slowly,
and let every sentence finish.

By the time you looked up,
your tea had gone cold.

You read on anyway.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, ENTRY_FILE), text, "utf8");
