// SYNTHETIC FIXTURE
import { useState } from 'react';
import { api } from '../../lib/api';

const PAGE_SIZE = 50;

export function useMembers() {
  const [page, setPage] = useState(1);
  const [status, setStatusFilter] = useState<string | null>(null);
  const { data, isLoading, error, mutate } = api.get('/api/members', {
    page, pageSize: PAGE_SIZE, status,
  });

  /** Optimistic single-member status change; reverts the row on failure. */
  async function setStatus(id: string, next: string) {
    const prev = data;
    mutate(optimistic(data, id, next), false);
    try {
      await api.patch(`/api/members/${id}`, { status: next });
    } catch (e) {
      mutate(prev, false);
      throw e;
    }
  }

  return { members: data?.members ?? [], page, setPage, status, setStatusFilter,
           isLoading, error, setStatus };
}
