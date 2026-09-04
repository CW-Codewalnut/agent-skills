// SYNTHETIC FIXTURE
import { describe, it, expect } from 'vitest';
import { routes } from '../../src/api/registry';

/**
 * Every route must appear here with its middleware chain. CI fails on an unregistered
 * route. See AGENTS.md > Tests.
 */
describe('route registry', () => {
  const expected = [
    ['GET  /api/members',                             ['withSession']],
    ['PATCH /api/members/:id',                        ['withSession', 'requireRole']],
    ['GET  /api/exports/members.csv',                 ['withSession', 'requireRole']],
    ['POST /api/partners/disbursements/callback',     ['withPartnerKey']],
  ];

  it('registers every route with its chain', () => {
    expect(routes.map(describeChain)).toEqual(expected);
  });
});
