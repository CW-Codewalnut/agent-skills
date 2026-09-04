// SYNTHETIC FIXTURE
import { forbidden } from '../../lib/errors';

export type Role = 'owner' | 'admin' | 'member' | 'viewer';

export interface RequestContext {
  userId: string;
  workspaceId: string;
  role: Role;
  /** Set only on partner-facing routes, resolved from the X-Partner-Key header. */
  partnerId?: string;
}

/** Resolves the session and the workspace membership role. */
export function withSession(handler: Handler): Handler {
  return async (req, res) => {
    const ctx = await resolveSession(req);
    if (!ctx) throw forbidden('NOT_AUTHENTICATED');
    req.ctx = ctx;
    return handler(req, res);
  };
}

/** Resolves a partner from the API key. Partner keys are issued per partner, one per env. */
export function withPartnerKey(handler: Handler): Handler {
  return async (req, res) => {
    const partnerId = await resolvePartnerKey(req.header('X-Partner-Key'));
    if (!partnerId) throw forbidden('UNKNOWN_PARTNER_KEY');
    req.ctx = { ...req.ctx, partnerId };
    return handler(req, res);
  };
}

export function requireRole(...allowed: Role[]) {
  return (ctx: RequestContext) => {
    if (!allowed.includes(ctx.role)) throw forbidden('INSUFFICIENT_ROLE');
  };
}
