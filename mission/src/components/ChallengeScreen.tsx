import { useRef, useState } from 'react'
import type { Challenge } from '../domain/challenge'
import { ProgressIndicator } from './ProgressIndicator'

type Props = {
  challenge: Challenge
  challengeIndex: number
  total: number
  incorrectAttempts: number
  onChoice: (optionId: string) => boolean
  onInteraction: () => void
}

export function ChallengeScreen({ challenge, challengeIndex, total, incorrectAttempts, onChoice, onInteraction }: Props) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [wrongId, setWrongId] = useState<string | null>(null)
  const [feedback, setFeedback] = useState('')
  const wrongLock = useRef(false)

  const choose = (optionId: string) => {
	if (wrongLock.current) return
	setSelectedId(optionId)
	setWrongId(null)
	setFeedback('')
	if (!onChoice(optionId)) {
	  setWrongId(optionId)
	  setFeedback('Skús ešte raz 😛')
	  wrongLock.current = true
	  window.setTimeout(() => { wrongLock.current = false }, 250)
	}
  }

  return (
	<main className="screen challenge-screen">
	  <ProgressIndicator current={challengeIndex} total={total} />
	  <h1 tabIndex={-1}>{challenge.title}</h1>

	  {challenge.kind === 'choice' ? (
		<>
		  {challenge.image && <img className="challenge-image" src={challenge.image.src} alt={challenge.image.alt} />}
		  <p className="question">{challenge.question}</p>
		  <fieldset className="choices">
			<legend className="sr-only">Vyber jednu odpoveď</legend>
			{challenge.options.map((option) => (
			  <button
				key={option.id}
				type="button"
				className={`choice-button${selectedId === option.id ? ' selected' : ''}${wrongId === option.id ? ' incorrect' : ''}`}
				aria-pressed={selectedId === option.id}
				onClick={() => choose(option.id)}
			  >
				<span>{option.label}</span>
				{wrongId === option.id && <span aria-hidden="true">✕</span>}
			  </button>
			))}
		  </fieldset>
		  {feedback && <p className="gentle-feedback" role="status">{feedback}</p>}
		  {incorrectAttempts >= 2 && challenge.hint && <p className="hint">Nápoveda: {challenge.hint}</p>}
		</>
	  ) : (
		<>
		  <p className="question">{challenge.body}</p>
		  <div className="action-buttons">
			{challenge.actions.map((action) => (
			  <button key={action.id} type="button" className="primary-button" onClick={onInteraction}>{action.label}</button>
			))}
		  </div>
		</>
	  )}
	</main>
  )
}
