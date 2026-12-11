import type { TreasureHuntConfig } from '../domain/challenge'

type Props = { config: TreasureHuntConfig }

export function RevealScreen({ config }: Props) {
  return (
	<main className="screen reveal-screen">
	  <div className="confetti" aria-hidden="true">
		{Array.from({ length: 18 }, (_, index) => <span key={index} />)}
	  </div>
	  <div className="gift-mark" aria-hidden="true">🎁</div>
	  <h1 tabIndex={-1}>{config.reveal.title}</h1>
	  {config.reveal.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
	  <p className="location">{config.reveal.location}</p>
	  <p className="closing">{config.reveal.closing}</p>
	</main>
  )
}
