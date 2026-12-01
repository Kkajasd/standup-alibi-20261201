// Standup Alibi Sprint — writes one excuse line to /output/entry.txt.
// Node stdlib only. Creates /output if missing, never deletes it,
// overwrites entry.txt in place.
import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse for missing the morning standup: the cat typed
// "I quit" into the standup thread at 8:58, and the morning since
// has been spent convincing HR it was a paw typo. Concrete detail,
// unexpected twist, payoff inside a single breath.
const LINE =
  "My cat walked across my keyboard at 8:58, typed 'I quit' into the standup thread, and I've spent the morning convincing HR it was a paw typo.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
