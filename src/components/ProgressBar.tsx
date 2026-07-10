interface ProgressBarProps {
  label: string;
  value: number;
  detail?: string;
}

export function ProgressBar({ label, value, detail }: ProgressBarProps) {
  const safeValue = Math.max(0, Math.min(100, value));
  return (
    <div className="progress-block">
      <div className="progress-label">
        <span>{label}</span>
        <strong>{detail ?? `${safeValue}%`}</strong>
      </div>
      <div className="progress-track" aria-label={label} aria-valuemax={100} aria-valuemin={0} aria-valuenow={safeValue} role="progressbar">
        <span style={{ width: `${safeValue}%` }} />
      </div>
    </div>
  );
}
