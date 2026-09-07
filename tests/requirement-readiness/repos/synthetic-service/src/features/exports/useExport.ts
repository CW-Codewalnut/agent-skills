// SYNTHETIC FIXTURE
/**
 * Triggers the member CSV export. Synchronous download: the browser holds the request
 * open until the server responds. No progress, no async job, no email delivery.
 */
export function useExport() {
  const { status } = useMembers();
  function download() {
    const qs = status ? `?status=${status}` : '';
    window.location.href = `/api/exports/members.csv${qs}`;
  }
  return { download };
}
