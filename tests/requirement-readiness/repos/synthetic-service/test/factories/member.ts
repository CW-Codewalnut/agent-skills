// SYNTHETIC FIXTURE
import { db } from '../../src/db/client';

let seq = 0;

/** Creates one member. Defaults: role 'member', status 'active'. */
export async function memberFactory(over: Partial<Member> = {}) {
  seq += 1;
  return insert('member', {
    workspace_id: over.workspace_id ?? (await workspaceFactory()).id,
    name: over.name ?? `Member ${seq}`,
    email: over.email ?? `member${seq}@example.test`,
    role: over.role ?? 'member',
    status: over.status ?? 'active',
    created_at: over.created_at ?? new Date(),
  });
}

/** Creates a workspace with one owner, one admin and `members` plain members. */
export async function workspaceWithMembers(members = 3) { /* ... */ }
