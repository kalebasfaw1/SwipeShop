// Recipient quiz: one question per screen, then a summary.
// Single-choice questions move on as soon as you tap an answer.
import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { AgeRange, Interest, Occasion, PriceBand, Recipient, Relationship } from '../types'
import {
  AGE_RANGES,
  BUDGETS,
  INTERESTS,
  MAX_INTERESTS,
  OCCASIONS,
  RELATIONSHIPS,
  interestColor,
  labelOf,
} from '../data/options'

type Step = 'who' | 'age' | 'occasion' | 'budget' | 'interests' | 'summary'
const QUESTION_STEPS: Step[] = ['who', 'age', 'occasion', 'budget', 'interests']

type Draft = Partial<Omit<Recipient, 'interests'>> & { interests: Interest[] }

interface QuizProps {
  /** Pass an existing recipient to edit it; the quiz then opens on the summary. */
  initial?: Recipient
  onDone: (recipient: Recipient) => void
}

function newId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

function isComplete(d: Draft): d is Draft & Omit<Recipient, 'id' | 'name' | 'occasionDate'> {
  return Boolean(d.relationship && d.ageRange && d.occasion && d.budget)
}

export function Quiz({ initial, onDone }: QuizProps) {
  const [draft, setDraft] = useState<Draft>(initial ? { ...initial } : { interests: [] })
  const [step, setStep] = useState<Step>(initial ? 'summary' : 'who')
  const [direction, setDirection] = useState(1)
  // When an answer is edited from the summary, go straight back to it afterwards.
  const [editingFromSummary, setEditingFromSummary] = useState(false)

  const stepIndex = QUESTION_STEPS.indexOf(step)

  function goTo(next: Step) {
    const nextIndex = next === 'summary' ? QUESTION_STEPS.length : QUESTION_STEPS.indexOf(next)
    const currentIndex = step === 'summary' ? QUESTION_STEPS.length : stepIndex
    setDirection(nextIndex >= currentIndex ? 1 : -1)
    setStep(next)
  }

  function advance() {
    if (editingFromSummary) {
      setEditingFromSummary(false)
      goTo('summary')
      return
    }
    goTo(QUESTION_STEPS[stepIndex + 1] ?? 'summary')
  }

  function back() {
    if (editingFromSummary) {
      setEditingFromSummary(false)
      goTo('summary')
    } else if (stepIndex > 0) {
      goTo(QUESTION_STEPS[stepIndex - 1])
    } else if (step === 'summary') {
      goTo('interests')
    }
  }

  function editFromSummary(s: Step) {
    setEditingFromSummary(true)
    goTo(s)
  }

  function update(patch: Partial<Draft>) {
    setDraft((d) => ({ ...d, ...patch }))
  }

  const advancing = useRef(false)
  function pickAndAdvance(patch: Partial<Draft>) {
    update(patch)
    if (advancing.current) return // ignore double taps
    advancing.current = true
    // Short pause so the tap highlight is visible before the screen slides.
    setTimeout(() => {
      advancing.current = false
      advance()
    }, 180)
  }

  function toggleInterest(i: Interest) {
    setDraft((d) => {
      if (d.interests.includes(i)) return { ...d, interests: d.interests.filter((x) => x !== i) }
      if (d.interests.length >= MAX_INTERESTS) return d
      return { ...d, interests: [...d.interests, i] }
    })
  }

  function finish() {
    if (!isComplete(draft)) return
    onDone({
      id: initial?.id ?? newId(),
      name: draft.name?.trim() || labelOf(RELATIONSHIPS, draft.relationship),
      relationship: draft.relationship,
      ageRange: draft.ageRange,
      occasion: draft.occasion,
      occasionDate: draft.occasionDate || undefined,
      budget: draft.budget,
      interests: draft.interests,
    })
  }

  const displayName = draft.name?.trim() || 'them'

  return (
    <div className="quiz">
      <header className="quiz-top">
        {step !== 'who' || editingFromSummary ? (
          <button className="link-btn" onClick={back}>
            ← Back
          </button>
        ) : (
          <span />
        )}
        <ol className="dots" aria-label={`Question ${Math.min(stepIndex + 1, 5)} of 5`}>
          {QUESTION_STEPS.map((s, i) => (
            <li
              key={s}
              className={step === 'summary' || i < stepIndex ? 'dot done' : i === stepIndex ? 'dot current' : 'dot'}
            />
          ))}
        </ol>
        <span className="quiz-top-spacer" />
      </header>

      <div className="quiz-stage">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.section
            key={step}
            className="quiz-step"
            custom={direction}
            initial={{ x: direction * 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: direction * -60, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {step === 'who' && (
              <>
                <h2>Who are you shopping for?</h2>
                <label className="field">
                  <span>Name or nickname (optional)</span>
                  <input
                    id="recipient-name"
                    type="text"
                    placeholder="Mom, Jake, Secret Santa…"
                    value={draft.name ?? ''}
                    maxLength={30}
                    onChange={(e) => update({ name: e.target.value })}
                  />
                </label>
                <p className="hint">They're my…</p>
                <Choices
                  options={RELATIONSHIPS}
                  selected={draft.relationship}
                  onPick={(v: Relationship) => update({ relationship: v })}
                />
                <NextButton disabled={!draft.relationship} onClick={advance} />
              </>
            )}

            {step === 'age' && (
              <>
                <h2>How old is {displayName}?</h2>
                <Choices
                  options={AGE_RANGES}
                  selected={draft.ageRange}
                  onPick={(v: AgeRange) => pickAndAdvance({ ageRange: v })}
                />
              </>
            )}

            {step === 'occasion' && (
              <>
                <h2>What's the occasion?</h2>
                <Choices
                  options={OCCASIONS}
                  selected={draft.occasion}
                  onPick={(v: Occasion) => update({ occasion: v })}
                />
                {draft.occasion && (
                  <label className="field">
                    <span>When is it? (optional)</span>
                    <input
                      id="occasion-date"
                      type="date"
                      value={draft.occasionDate ?? ''}
                      onChange={(e) => update({ occasionDate: e.target.value })}
                    />
                  </label>
                )}
                <NextButton disabled={!draft.occasion} onClick={advance} />
              </>
            )}

            {step === 'budget' && (
              <>
                <h2>What's your budget?</h2>
                <Choices
                  options={BUDGETS}
                  selected={draft.budget}
                  onPick={(v: PriceBand) => pickAndAdvance({ budget: v })}
                />
              </>
            )}

            {step === 'interests' && (
              <>
                <h2>What is {displayName} into?</h2>
                <p className="hint">
                  Pick up to {MAX_INTERESTS}. {draft.interests.length}/{MAX_INTERESTS} chosen
                </p>
                <div className="chips">
                  {INTERESTS.map((i) => {
                    const on = draft.interests.includes(i.value)
                    const full = !on && draft.interests.length >= MAX_INTERESTS
                    return (
                      <button
                        key={i.value}
                        className={on ? 'chip on' : 'chip'}
                        style={on ? { background: i.color, borderColor: i.color } : undefined}
                        aria-pressed={on}
                        disabled={full}
                        onClick={() => toggleInterest(i.value)}
                      >
                        {i.label}
                      </button>
                    )
                  })}
                </div>
                <NextButton
                  label={draft.interests.length ? 'Next' : 'Skip'}
                  onClick={advance}
                />
              </>
            )}

            {step === 'summary' && (
              <>
                <h2>Gifts for {draft.name?.trim() || labelOf(RELATIONSHIPS, draft.relationship)}</h2>
                <p className="hint">Tap anything to change it.</p>
                <div className="summary">
                  <SummaryRow label="Who" onEdit={() => editFromSummary('who')}>
                    {labelOf(RELATIONSHIPS, draft.relationship)}
                    {draft.name?.trim() ? ` · ${draft.name.trim()}` : ''}
                  </SummaryRow>
                  <SummaryRow label="Age" onEdit={() => editFromSummary('age')}>
                    {labelOf(AGE_RANGES, draft.ageRange)}
                  </SummaryRow>
                  <SummaryRow label="Occasion" onEdit={() => editFromSummary('occasion')}>
                    {labelOf(OCCASIONS, draft.occasion)}
                    {draft.occasionDate ? ` · ${formatDate(draft.occasionDate)}` : ''}
                  </SummaryRow>
                  <SummaryRow label="Budget" onEdit={() => editFromSummary('budget')}>
                    {labelOf(BUDGETS, draft.budget)}
                  </SummaryRow>
                  <SummaryRow label="Into" onEdit={() => editFromSummary('interests')}>
                    {draft.interests.length ? (
                      <span className="mini-chips">
                        {draft.interests.map((i) => (
                          <span key={i} className="mini-chip" style={{ background: interestColor(i) }}>
                            {labelOf(INTERESTS, i)}
                          </span>
                        ))}
                      </span>
                    ) : (
                      'Anything'
                    )}
                  </SummaryRow>
                </div>
                <button className="primary-btn" disabled={!isComplete(draft)} onClick={finish}>
                  Find gifts
                </button>
              </>
            )}
          </motion.section>
        </AnimatePresence>
      </div>
    </div>
  )
}

function Choices<T extends string>({
  options,
  selected,
  onPick,
}: {
  options: { value: T; label: string }[]
  selected: T | undefined
  onPick: (v: T) => void
}) {
  return (
    <div className="choices">
      {options.map((o) => (
        <button
          key={o.value}
          className={o.value === selected ? 'choice on' : 'choice'}
          aria-pressed={o.value === selected}
          onClick={() => onPick(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

function NextButton({ disabled, onClick, label = 'Next' }: { disabled?: boolean; onClick: () => void; label?: string }) {
  return (
    <button className="primary-btn" disabled={disabled} onClick={onClick}>
      {label}
    </button>
  )
}

function SummaryRow({ label, onEdit, children }: { label: string; onEdit: () => void; children: React.ReactNode }) {
  return (
    <button className="summary-row" onClick={onEdit}>
      <span className="summary-label">{label}</span>
      <span className="summary-value">{children}</span>
      <span className="edit" aria-hidden>
        Edit
      </span>
    </button>
  )
}

function formatDate(iso: string): string {
  const d = new Date(iso + 'T00:00:00')
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}
