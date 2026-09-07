// SYNTHETIC FIXTURE
/** All amounts in this system are integer paise. Never use floats. */
export type Paise = number;

export function splitEvenly(total: Paise, parts: number): Paise[] {
  const base = Math.floor(total / parts);
  const out = new Array(parts).fill(base);
  // Residue always goes to the final instalment (see AGENTS.md > Money).
  out[parts - 1] += total - base * parts;
  return out;
}

export function assertPaise(n: number): Paise {
  if (!Number.isInteger(n)) throw new Error('amount must be integer paise');
  return n;
}
