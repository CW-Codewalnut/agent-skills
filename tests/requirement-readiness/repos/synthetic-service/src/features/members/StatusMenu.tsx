// SYNTHETIC FIXTURE
/** Per-row menu: Activate / Deactivate. Disabled for the current user's own row. */
export function StatusMenu({ member, onChange }: Props) {
  const self = useCurrentUser().id === member.id;
  return (
    <Menu disabled={self} tooltip={self ? 'You cannot change your own status' : undefined}>
      <MenuItem onSelect={() => onChange('deactivated')}>Deactivate</MenuItem>
      <MenuItem onSelect={() => onChange('active')}>Activate</MenuItem>
    </Menu>
  );
}
