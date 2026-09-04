// SYNTHETIC FIXTURE. Existing server-side feature-flag reader.
const enabled = new Set<string>();

export function isEnabled(flag: string, entityId: string) {
  return enabled.has(`${flag}:${entityId}`);
}
