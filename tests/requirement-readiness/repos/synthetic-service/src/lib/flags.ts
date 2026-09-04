// SYNTHETIC FIXTURE. Existing server-side feature-flag reader.
const enabled = new Set<string>();

export function isEnabled(flag: string, entityId: string) {
  return enabled.has(`${flag}:${entityId}`);
}

/** Existing administrative/test seam; authorization lives at its caller. */
export function setEnabled(flag: string, entityId: string, value: boolean) {
  const key = `${flag}:${entityId}`;
  if (value) enabled.add(key);
  else enabled.delete(key);
}
