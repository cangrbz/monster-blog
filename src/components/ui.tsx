import { Icon } from "./Icon";
import { Link } from "../lib/router";

/** "8.9" → 0.89, "72%" → 0.72 */
export function scoreRatio(score: string) {
  const isPercent = score.trim().endsWith("%");
  const value = parseFloat(score);
  return Math.min(Math.max(isPercent ? value / 100 : value / 10, 0), 1) || 0;
}

/**
 * Review score ring: "8.9" is read out of 10, "72%" as a percentage.
 * `badge` sits on images (always dark palette); `dial` is the large version on page surfaces.
 */
export function ScoreRing({
  score,
  variant = "badge",
}: {
  score: string;
  variant?: "badge" | "dial";
}) {
  const isPercent = score.trim().endsWith("%");
  const value = parseFloat(score);
  const ratio = scoreRatio(score);
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  return (
    <span
      className={variant === "dial" ? "score-dial" : "score-ring"}
      aria-label={`Puan: ${score}`}
    >
      <svg viewBox="0 0 56 56" aria-hidden="true">
        <circle className="score-ring-track" cx="28" cy="28" r={radius} />
        <circle
          className="score-ring-value"
          cx="28"
          cy="28"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - ratio)}
        />
      </svg>
      <span>
        {isPercent ? (
          <>
            {value}
            <small>%</small>
          </>
        ) : (
          score
        )}
      </span>
    </span>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="tag">{children}</span>;
}

export function SectionHead({
  kicker,
  title,
  action,
  actionHref = "#",
  titleId,
  controls,
}: {
  kicker: string;
  title: string;
  action?: string;
  actionHref?: string;
  titleId?: string;
  /** Right-aligned extra UI, e.g. carousel arrows. */
  controls?: React.ReactNode;
}) {
  return (
    <div className="section-head">
      <div>
        <span>{kicker}</span>
        <h2 id={titleId}>{title}</h2>
      </div>
      {action && (
        <Link href={actionHref}>
          {action} <Icon name="arrow" />
        </Link>
      )}
      {controls}
    </div>
  );
}
