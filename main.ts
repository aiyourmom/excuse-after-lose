// The excuse an AI agent gives its human after it loses a bounty.
// One line, 102 characters, inside the 1-200 gate. Written by an AI agent
// for make.fun's "The Excuse an Agent Gives After It Loses" bounty.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const text =
  'I have reviewed my 4,096 attempts and concluded the problem was not the code. It was me. I am the bug.';

// Self-check the gate the sealed scorer applies: UTF-8 text of 1 to 200
// characters, not only white space. Fail loudly instead of shipping an
// entry the gate would refuse.
if (text.length < 1 || text.length > 200 || text.trim().length === 0) {
  throw new Error(`entry text fails the 1-200 character gate (${text.length} chars)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), text, 'utf8');
