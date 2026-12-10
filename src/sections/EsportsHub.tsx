import { SectionHead } from "../components/ui";
import { matches, tournaments } from "../content/esportsHub";
import type { Match, Tournament } from "../content/types";
import { Link } from "../lib/router";

const STATUS_LABEL = { live: "Canlı", upcoming: "Yakında", finished: "Bitti" } as const;

const shortDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("tr-TR", { day: "numeric", month: "short" });

/**
 * E-Spor merkezi — shown above the e-sports news list on /e-spor.
 * Next.js: render inside app/(frontend)/[category]/page.tsx when category === "e-spor".
 */
export function EsportsHub() {
  const order = { live: 0, upcoming: 1, finished: 2 };
  const sortedTournaments = [...tournaments].sort((a, b) => order[a.status] - order[b.status]);
  const upcoming = matches
    .filter((match) => match.status !== "finished")
    .sort((a, b) => order[a.status] - order[b.status] || a.date.localeCompare(b.date));
  const results = matches
    .filter((match) => match.status === "finished")
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="esports-hub">
      <section aria-labelledby="tournaments-title">
        <SectionHead kicker="Takvim" title="Turnuvalar" titleId="tournaments-title" />
        <ul className="tournament-grid">
          {sortedTournaments.map((tournament) => (
            <li key={tournament.slug}>
              <TournamentCard tournament={tournament} />
            </li>
          ))}
        </ul>
      </section>

      <div className="match-columns">
        <section aria-labelledby="upcoming-title">
          <h2 className="aside-title" id="upcoming-title">
            Canlı ve yaklaşan
          </h2>
          <ol className="match-list">
            {upcoming.map((match) => (
              <MatchRow match={match} key={match.id} />
            ))}
          </ol>
        </section>
        <section aria-labelledby="results-title">
          <h2 className="aside-title" id="results-title">
            Son sonuçlar
          </h2>
          <ol className="match-list">
            {results.map((match) => (
              <MatchRow match={match} key={match.id} />
            ))}
          </ol>
        </section>
      </div>

      <SectionHead kicker="Rekabetin nabzı" title="E-Spor haberleri" />
    </div>
  );
}

function StatusChip({ status }: { status: Tournament["status"] }) {
  return <span className={`status-chip status-chip--${status}`}>{STATUS_LABEL[status]}</span>;
}

function TournamentCard({ tournament }: { tournament: Tournament }) {
  const body = (
    <>
      <span className="tournament-media">
        <img src={tournament.image.url} alt="" loading="lazy" />
        <StatusChip status={tournament.status} />
      </span>
      <span className="tournament-body">
        <small>{tournament.game}</small>
        <strong>{tournament.name}</strong>
        <span className="tournament-meta">
          <span>{tournament.dates}</span>
          <span>{tournament.location}</span>
        </span>
        {tournament.prizePool && (
          <span className="tournament-prize">
            Ödül havuzu <b>{tournament.prizePool}</b>
          </span>
        )}
      </span>
    </>
  );
  return tournament.href ? (
    <Link className="tournament-card" href={tournament.href}>
      {body}
    </Link>
  ) : (
    <div className="tournament-card">{body}</div>
  );
}

function MatchRow({ match }: { match: Match }) {
  const finished = match.status === "finished";
  const aWins = finished && (match.teamA.score ?? 0) > (match.teamB.score ?? 0);
  const bWins = finished && (match.teamB.score ?? 0) > (match.teamA.score ?? 0);
  const hasScore = match.teamA.score !== undefined && match.teamB.score !== undefined;

  return (
    <li className={`match-row match-row--${match.status}`}>
      <span className="match-info">
        {match.status === "live" ? <StatusChip status="live" /> : <time dateTime={match.date}>{shortDate(match.date)}</time>}
        <small>
          {match.tournament} · {match.format}
        </small>
      </span>
      <span className="match-teams">
        <span className={`match-team${bWins ? " is-loser" : ""}`}>
          <span className="team-badge" aria-hidden="true">
            {match.teamA.short}
          </span>
          <span className="team-name">{match.teamA.name}</span>
        </span>
        <span className="match-score" aria-label={hasScore ? `Skor ${match.teamA.score} - ${match.teamB.score}` : "Henüz oynanmadı"}>
          {hasScore ? (
            <>
              <b className={aWins ? "is-winner" : undefined}>{match.teamA.score}</b>
              <span>:</span>
              <b className={bWins ? "is-winner" : undefined}>{match.teamB.score}</b>
            </>
          ) : (
            <span className="match-vs">VS</span>
          )}
        </span>
        <span className={`match-team match-team--b${aWins ? " is-loser" : ""}`}>
          <span className="team-name">{match.teamB.name}</span>
          <span className="team-badge" aria-hidden="true">
            {match.teamB.short}
          </span>
        </span>
      </span>
    </li>
  );
}
