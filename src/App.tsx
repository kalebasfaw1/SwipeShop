import { useMemo, useState } from 'react'
import { GIFTS } from './data/gifts'
import { BUDGETS, OCCASIONS, labelOf } from './data/options'
import { giftsFor } from './lib/match'
import { Quiz } from './components/Quiz'
import { Deck } from './components/Deck'
import type { Recipient } from './types'

type Screen = 'quiz' | 'deck'

export default function App() {
  const [screen, setScreen] = useState<Screen>('quiz')
  const [recipient, setRecipient] = useState<Recipient | null>(null)
  // Bumped after every quiz so the deck starts fresh from the first card.
  const [deckVersion, setDeckVersion] = useState(0)

  const gifts = useMemo(() => (recipient ? giftsFor(recipient, GIFTS) : []), [recipient])

  function handleQuizDone(r: Recipient) {
    setRecipient(r)
    setDeckVersion((v) => v + 1)
    setScreen('deck')
  }

  return (
    <main className="app">
      <header className="top">
        <h1>SwipeShop</h1>
        {screen === 'deck' && recipient && (
          <button className="recipient-pill" onClick={() => setScreen('quiz')}>
            <span>
              For <strong>{recipient.name}</strong> · {labelOf(OCCASIONS, recipient.occasion)} ·{' '}
              {labelOf(BUDGETS, recipient.budget)}
            </span>
            <span className="edit">Edit</span>
          </button>
        )}
      </header>

      {screen === 'quiz' ? (
        <Quiz initial={recipient ?? undefined} onDone={handleQuizDone} />
      ) : (
        <Deck key={deckVersion} gifts={gifts} onRetakeQuiz={() => setScreen('quiz')} />
      )}
    </main>
  )
}
