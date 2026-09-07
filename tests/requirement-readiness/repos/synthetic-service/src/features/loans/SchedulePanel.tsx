// SYNTHETIC FIXTURE. Existing schedule display.
type Instalment = { instalmentNo: number; principalPaise: number; interestPaise: number };

export function SchedulePanel({ rows }: { rows: Instalment[] }) {
  return (
    <ol aria-label="Repayment schedule">
      {rows.map((row) => (
        <li key={row.instalmentNo}>
          Instalment {row.instalmentNo}: {row.principalPaise + row.interestPaise} paise
        </li>
      ))}
    </ol>
  );
}

// The component renders the rows it is given. Version selection belongs to the schedule query.
