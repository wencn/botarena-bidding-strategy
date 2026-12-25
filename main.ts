// Strategy note: pass when no valid bid exists (ceiling at or below the
// 3-points-per-unit cost, or the order is larger than the capacity left).
// Otherwise bid halfway between the lowest valid bid (cost + 1) and the
// ceiling, moving closer to the ceiling as capacity grows scarce relative
// to the orders remaining, so scarce capacity is only spent at a good price.
// Early in a duel, pass on orders whose margin is under 2 points per
// capacity unit, keeping capacity for better orders; late in a duel bid on
// any valid order rather than leave capacity unused. The decision is a pure
// function of the five numbers on the line: no randomness, clock, network,
// or state carried between lines, so two runs write identical bytes.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const COST_PER_UNIT = 3;

function decide(order: number, size: number, ceiling: number, capacity: number, seat: number): string {
  const cost = COST_PER_UNIT * size;
  if (size > capacity || ceiling <= cost) return 'pass';
  const room = ceiling - cost - 1; // headroom above the lowest valid bid
  const ordersLeft = Math.max(1, 31 - order);
  const scarcity = Math.max(0, 1 - capacity / (3 * ordersLeft));
  let bid = cost + 1 + Math.floor(room * 0.5) + Math.round(room * 0.6 * scarcity);
  if (bid > ceiling) bid = ceiling;
  if (bid < cost + 1) bid = cost + 1;
  // Keep capacity for better orders early on; use it up late.
  if (order < 26 && (bid - cost) / size < 2) return 'pass';
  void seat; // seat priority only breaks ties; the price above already balances win rate and margin
  return String(bid);
}

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outputDir, { recursive: true });
for (const name of readdirSync(inputDir)) {
  if (!name.endsWith('.in')) continue;
  const lines = readFileSync(join(inputDir, name), 'utf8').trim().split('\n');
  const n = Number(lines[0]);
  const answers: string[] = [];
  for (let i = 1; i <= n; i++) {
    const [order, size, ceiling, capacity, seat] = lines[i].trim().split(/\s+/).map(Number);
    answers.push(decide(order, size, ceiling, capacity, seat));
  }
  writeFileSync(join(outputDir, name.replace(/\.in$/, '.out')), answers.join('\n') + '\n');
}
