// One sentence, at most 180 characters: the single best upgrade that turns
// a packet of instant noodles into a restaurant-grade bowl.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'Stir a spoonful of chili crisp and a knob of butter into the steaming broth, and the noodles turn glossy, fiery, and rich enough to make the packet feel underdressed.';

if (line.includes('\n')) throw new Error('the upgrade must be one line');
if (line.length > 180) throw new Error(`the sentence rambled: ${line.length} characters, gate is 180`);
if (line.length < 60) throw new Error('the upgrade was suspiciously brief');
if (!/noodles/i.test(line)) throw new Error('the upgrade forgot the noodles');
if (line !== line.trim()) throw new Error('the sentence left stray spaces at the edges');
if (line.includes('  ')) throw new Error('the sentence stumbled over a double space');
if (!line.endsWith('.')) throw new Error('the sentence never finished');

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n');
console.log(`noodle upgrade handed in (${line.length}/180 characters):`);
console.log(line);
