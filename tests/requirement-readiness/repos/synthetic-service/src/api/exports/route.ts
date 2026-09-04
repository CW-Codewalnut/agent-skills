// SYNTHETIC FIXTURE
import { withSession, requireRole } from '../middleware/auth';
import { db } from '../../db/client';
import { toCsv } from './csv';

/** Hard cap. Nothing tells the caller when it is hit. */
const MAX_EXPORT_ROWS = 1000;
const CHUNK = 250;

/**
 * GET /api/exports/members.csv?status=
 * Streams the member list as CSV, chunked with LIMIT/OFFSET.
 */
export const exportMembersCsv = withSession(async (req, res) => {
  requireRole('owner', 'admin')(req.ctx);
  res.setHeader('Content-Type', 'text/csv');

  let offset = 0;
  const all: MemberRow[] = [];
  while (offset < MAX_EXPORT_ROWS) {
    const chunk = await db.query(
      `SELECT id, name, email, status, created_at
         FROM member
        WHERE workspace_id = $1
          AND ($2::text IS NULL OR status = $2)
        ORDER BY created_at DESC
        LIMIT $3 OFFSET $4`,
      [req.ctx.workspaceId, req.query.status ?? null, CHUNK, offset],
    );
    if (!chunk.length) break;
    all.push(...chunk);
    offset += CHUNK;
  }

  // Truncated silently once MAX_EXPORT_ROWS is reached.
  res.send(toCsv(all));
});
