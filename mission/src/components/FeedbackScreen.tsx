import type { Challenge } from '../domain/challenge'

type Props = { challenge: Challenge; onContinue: () => void }

export function FeedbackScreen({ challenge, onContinue }: Props) {
  return (
	<main className="screen feedback-screen">
	  <div className="success-mark" aria-hidden="true">✓</div>
	  <h1 tabIndex={-1}>Super! ❤️</h1>
	  <p role="status">{challenge.success}</p>
	  <button className="primary-button" type="button" onClick={onContinue}>Pokračovať</button>
	</main>
  )
}
