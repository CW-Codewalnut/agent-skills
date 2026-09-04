// SYNTHETIC FIXTURE
import { useMembers } from './useMembers';
import { StatusMenu } from './StatusMenu';

/**
 * Workspace member directory. One row per member, with a per-row status menu.
 * There is no selection model: no checkboxes, no multi-select, no bulk action bar.
 */
export function MemberList() {
  const { members, page, setPage, isLoading, error, setStatus } = useMembers();

  if (isLoading) return <TableSkeleton rows={10} />;
  if (error) return <InlineError code={error.code} onRetry={() => setPage(page)} />;
  if (!members.length) return <EmptyState title="No members match this filter" />;

  return (
    <table>
      <tbody>
        {members.map((m) => (
          <tr key={m.id}>
            <td>{m.name}</td>
            <td>{m.email}</td>
            <td>{m.status}</td>
            <td>
              {/* Single-member action. Optimistic, reverted with an inline row error. */}
              <StatusMenu member={m} onChange={(s) => setStatus(m.id, s)} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
