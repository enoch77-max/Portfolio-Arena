import { Check } from 'lucide-react';
import { SCOPE_QUESTIONS, type BuildKind } from '../../data/builder';

/**
 * STEP 02 — A few scoping questions that adapt to the chosen type.
 * Answers land in the brief, so the first real conversation skips the
 * twenty-question interview. Fully optional — defaults are shown, never forced.
 */
export default function QuestionsStep({
  kind,
  answers,
  onAnswer,
}: {
  kind: BuildKind;
  answers: Record<string, string>;
  onAnswer: (id: string, value: string) => void;
}) {
  const questions = SCOPE_QUESTIONS[kind];
  if (!questions.length) return null;

  return (
    <div className="bd-questions">
      {questions.map((q) => (
        <div className="bd-question" key={q.id}>
          <span className="bd-question__label">{q.label}</span>
          <div className="bd-question__opts" role="radiogroup" aria-label={q.label}>
            {q.options.map((opt) => {
              const on = answers[q.id] === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => onAnswer(q.id, on ? '' : opt)}
                  className={`bd-opt ${on ? 'is-on' : ''}`}
                >
                  {on && <Check size={12} strokeWidth={3} aria-hidden />}
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <p className="bd-hint">Skip anything you're unsure of — we'll confirm on our call.</p>
    </div>
  );
}
