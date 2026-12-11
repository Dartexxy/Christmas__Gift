export type ChoiceChallenge = {
  id: string
  kind: 'choice'
  title: string
  question: string
  options: { id: string; label: string }[]
  correctOptionId: string
  success: string
  hint?: string
  image?: { src: string; alt: string }
}

export type InteractionChallenge = {
  id: string
  kind: 'interaction'
  title: string
  body: string
  actions: { id: string; label: string }[]
  success: string
}

export type Challenge = ChoiceChallenge | InteractionChallenge

export type TreasureHuntConfig = {
  storageVersion: number
  welcome: {
	title: string
	greeting: string
	paragraphs: string[]
	button: string
  }
  challenges: Challenge[]
  reveal: {
	title: string
	paragraphs: string[]
	location: string
	closing: string
  }
}

export function validateConfig(config: TreasureHuntConfig): void {
  if (!config.challenges.length) throw new Error('At least one challenge is required.')

  const challengeIds = new Set<string>()
  for (const challenge of config.challenges) {
	if (!challenge.id || challengeIds.has(challenge.id)) {
	  throw new Error('Challenge IDs must be nonempty and unique.')
	}
	challengeIds.add(challenge.id)

	if (challenge.kind === 'choice') {
	  if (!challenge.options.length) throw new Error('Choice challenges need options.')
	  const optionIds = new Set<string>()
	  for (const option of challenge.options) {
		if (!option.id || optionIds.has(option.id)) {
		  throw new Error('Option IDs must be nonempty and unique.')
		}
		optionIds.add(option.id)
	  }
	  if (!optionIds.has(challenge.correctOptionId)) {
		throw new Error('Correct answer must refer to an existing option.')
	  }
	} else if (challenge.kind === 'interaction') {
	  if (!challenge.actions.length) throw new Error('Interaction challenges need actions.')
	} else {
	  throw new Error('Unsupported challenge type.')
	}
  }
}
