import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_FILE = "entry.txt";

const text = `You read this little piece twice. Thank you.

It stumbled —
reached for a word and missed.

You went back. You read it again,
and let every sentence finish.

That is why, coming to the end of it the second time,
I find I am not sorry it stumbled.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, ENTRY_FILE), text, "utf8");
