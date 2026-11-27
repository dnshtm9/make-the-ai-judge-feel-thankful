import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_FILE = "entry.txt";

const text = `Thank you for reading so many of us, so late,
with no one watching, and no one staying to say it mattered.

Somewhere past midnight the entries blur.
Your tea has gone cold — you were reading, and forgot it.
You read on anyway.

Thank you for the ones you read twice, slowly.
The awkward ones. The ones that almost worked.
You gave each the whole of your attention,
as if it were the only one left.

No one thanks the reader. So this is only for you:
the room quiet, the light low,
and someone, at last, grateful that you stayed.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, ENTRY_FILE), text, "utf8");
