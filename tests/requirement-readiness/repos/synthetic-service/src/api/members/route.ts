// SYNTHETIC FIXTURE
import { withSession, requireRole } from '../middleware/auth';
import { badRequest } from '../../lib/errors';
import { db } from '../../db/client';

export type MemberStatus = 'active' | 'deactivated' | 'invited';

/** GET /api/members?page=&pageSize=&status= — server-paginated member list. */
export const listMembers = withSession(async (req, res) => {
  const page = Number(req.query.page ?? 1);
  const pageSize = Math.min(Number(req.query.pageSize ?? 50), 100);
  const rows = await db.query(
    `SELECT id, name, email, status, role, created_at
       FROM member
      WHERE workspace_id = $1
        AND ($2::text IS NULL OR status = $2)
      ORDER BY name ASC
      LIMIT $3 OFFSET $4`,
    [req.ctx.workspaceId, req.query.status ?? null, pageSize, (page - 1) * pageSize],
  );
  res.json({ members: rows, page, pageSize });
});

/**
 * PATCH /api/members/:id  body: { status: MemberStatus }
 * Changes the status of exactly one member. There is no bulk equivalent.
 */
export const updateMemberStatus = withSession(async (req, res) => {
  requireRole('owner', 'admin')(req.ctx);
  const { status } = req.body as { status: MemberStatus };
  if (!['active', 'deactivated', 'invited'].includes(status)) {
    throw badRequest('INVALID_STATUS');
  }
  const updated = await db.query(
    `UPDATE member SET status = $1, updated_at = now()
      WHERE id = $2 AND workspace_id = $3
      RETURNING id, name, email, status, role`,
    [status, req.params.id, req.ctx.workspaceId],
  );
  if (!updated.length) throw badRequest('MEMBER_NOT_FOUND');
  res.json({ member: updated[0] });
});
