// SYNTHETIC FIXTURE
const COLUMNS = ['id', 'name', 'email', 'status', 'created_at'] as const;

export function toCsv(rows: Record<string, unknown>[]): string {
  const header = COLUMNS.join(',');
  const body = rows.map((r) => COLUMNS.map((c) => escape(r[c])).join(',')).join('\n');
  return `${header}\n${body}\n`;
}

const escape = (v: unknown) => {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
