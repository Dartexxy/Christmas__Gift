import { useEffect } from 'react'
import './App.css'
import { treasureHuntConfig } from './config/treasureHunt'
import { validateConfig } from './domain/challenge'
import { useHuntProgress } from './hooks/useHuntProgress'
import { WelcomeScreen } from './components/WelcomeScreen'
import { ChallengeScreen } from './components/ChallengeScreen'
import { FeedbackScreen } from './components/FeedbackScreen'
import { RevealScreen } from './components/RevealScreen'

validateConfig(treasureHuntConfig)

function App() {
  const hunt = useHuntProgress(treasureHuntConfig)
  const { progress } = hunt

  useEffect(() => {
    const heading = document.querySelector<HTMLElement>('.screen h1')
    heading?.focus()
  }, [progress.phase, progress.challengeIndex])

  const restart = () => {
    if (window.confirm('Naozaj chceš začať misiu odznova?')) hunt.restart()
  }

  let content
  if (progress.phase === 'welcome') {
    content = <WelcomeScreen config={treasureHuntConfig} onStart={hunt.start} />
  } else if (progress.phase === 'reveal') {
    content = <RevealScreen config={treasureHuntConfig} />
  } else {
    const challenge = treasureHuntConfig.challenges[progress.challengeIndex]
    if (progress.phase === 'feedback') {
      content = <FeedbackScreen challenge={challenge} onContinue={hunt.continueFromFeedback} />
    } else {
      content = (
        <ChallengeScreen
          key={challenge.id}
          challenge={challenge}
          challengeIndex={progress.challengeIndex}
          total={treasureHuntConfig.challenges.length}
          incorrectAttempts={progress.incorrectAttempts}
          onChoice={hunt.submitChoice}
          onInteraction={hunt.completeInteraction}
        />
      )
    }
  }

  return (
    <div className="app-shell">
      <div className="snow" aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => <span key={index} />)}
      </div>
      {content}
      {progress.phase !== 'welcome' && (
        <button className="restart-button" type="button" onClick={restart}>Začať odznova</button>
      )}
    </div>
  )
}

export default App
