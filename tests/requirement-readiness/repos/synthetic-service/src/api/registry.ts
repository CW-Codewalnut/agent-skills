// SYNTHETIC FIXTURE
import { listMembers, updateMemberStatus } from './members/route';
import { exportMembersCsv } from './exports/route';
import { disbursementCallback } from './disbursements/webhook.route';

export const routes = [
  { method: 'GET',   path: '/api/members',                         handler: listMembers },
  { method: 'PATCH', path: '/api/members/:id',                     handler: updateMemberStatus },
  { method: 'GET',   path: '/api/exports/members.csv',             handler: exportMembersCsv },
  { method: 'POST',  path: '/api/partners/disbursements/callback', handler: disbursementCallback },
];
