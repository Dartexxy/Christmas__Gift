import type { TreasureHuntConfig } from '../domain/challenge'

type Props = { config: TreasureHuntConfig; onStart: () => void }

export function WelcomeScreen({ config, onStart }: Props) {
  return (
	<main className="screen welcome-screen">
	  <div className="ornament" aria-hidden="true">🎄</div>
	  <h1 tabIndex={-1}>{config.welcome.title}</h1>
	  <p className="greeting">{config.welcome.greeting}</p>
	  {config.welcome.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
	  <button className="primary-button" type="button" onClick={onStart}>{config.welcome.button}</button>
	</main>
  )
}
