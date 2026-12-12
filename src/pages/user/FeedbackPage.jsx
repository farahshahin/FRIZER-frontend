import {useNavigate} from "react-router-dom";
import {useState} from "react";
const STARS=[1,2,3,4,5];
import {ChoiceChips,fieldClass,StepShell} from "../../components/common/StepShell";
import {useLanguage} from "../../hooks/useFlowLanguage";
import {useNomination} from "../../context/NominationContext";
export default function FeedbackPage() {
  const { data, update } = useNomination();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [hover, setHover] = useState(0);

  const rated = data.rating > 0;
  const lit = hover || data.rating;

  const toggleReason = (id) => {
    const on = data.feedbackReasons.includes(id);
    update({
      feedbackReasons: on
        ? data.feedbackReasons.filter((r) => r !== id)
        : [...data.feedbackReasons, id],
    });
  };

  return (
    <StepShell step={1} title={t.feedback.title}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!rated) return;
          void navigate("/nomination");
        }}
      >
        <div
          role="radiogroup"
          aria-label={t.feedback.rateHint}
          className="flex items-center gap-1 sm:gap-2"
          onMouseLeave={() => setHover(0)}
        >
          {STARS.map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={data.rating === n}
              aria-label={t.feedback.starLabel(n)}
              onClick={() => update({ rating: n })}
              onMouseEnter={() => setHover(n)}
              className="rounded-full p-1.5 transition-transform hover:scale-110 active:scale-95 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-primary/25"
            >
              <i aria-hidden="true" className={"bi "+(n<=lit?"bi-star-fill":"bi-star")+" flow-star "+(n<=lit?"lit":"")}/>
            </button>
          ))}
        </div>
        <p className="mt-3 text-lg text-muted-foreground sm:text-xl">{t.feedback.rateHint}</p>

        {rated && (
          <div className="animate-pop-in mt-10">
            <h2 className="font-display text-2xl font-black text-foreground sm:text-3xl">
              {t.feedback.why}
            </h2>
            <p className="mt-2 mb-5 text-lg text-muted-foreground">{t.feedback.pick}</p>
            <ChoiceChips
              options={t.feedback.reasons}
              selected={data.feedbackReasons}
              onToggle={toggleReason}
              label={t.feedback.why}
            />

            <label
              htmlFor="feedback"
              className="mt-10 block text-xl font-bold text-foreground sm:text-2xl"
            >
              {t.feedback.more}
            </label>
            <textarea
              id="feedback"
              rows={4}
              value={data.feedback}
              onChange={(e) => update({ feedback: e.target.value })}
              placeholder={t.feedback.placeholder}
              className={`${fieldClass} mt-4 resize-none`}
            />
          </div>
        )}

        <button
          type="submit"
          disabled={!rated}
          className="btn-pop mt-8 w-full gap-3 px-10 py-4 text-xl sm:w-auto"
        >
          {t.feedback.submit}
          <i className="bi bi-arrow-right" aria-hidden="true"/>
        </button>
      </form>
    </StepShell>
  );
}