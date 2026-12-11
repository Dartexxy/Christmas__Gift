type Props = { current: number; total: number }

export function ProgressIndicator({ current, total }: Props) {
  const percent = ((current + 1) / total) * 100
  return (
	<div className="progress" aria-label={`Úloha ${current + 1} z ${total}`}>
	  <div className="progress-label">Úloha {current + 1} z {total}</div>
	  <div className="progress-track" aria-hidden="true">
		<div className="progress-fill" style={{ width: `${percent}%` }} />
	  </div>
	</div>
  )
}
