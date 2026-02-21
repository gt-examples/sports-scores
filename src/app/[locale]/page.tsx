import { T, Num, DateTime, Branch, Var } from "gt-next";
import { getGT } from "gt-next/server";
import { LocaleSelector } from "gt-next";

type MatchStatus = "live" | "finished" | "upcoming";

interface Match {
  id: number;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  status: MatchStatus;
  date: Date;
  league: string;
  minute?: number;
}

const matches: Match[] = [
  {
    id: 1,
    homeTeam: "FC Barcelona",
    awayTeam: "Real Madrid",
    homeScore: 2,
    awayScore: 1,
    status: "live",
    date: new Date("2026-02-19T20:00:00"),
    league: "La Liga",
    minute: 67,
  },
  {
    id: 2,
    homeTeam: "Manchester City",
    awayTeam: "Liverpool",
    homeScore: 3,
    awayScore: 3,
    status: "finished",
    date: new Date("2026-02-19T15:00:00"),
    league: "Premier League",
  },
  {
    id: 3,
    homeTeam: "Bayern Munich",
    awayTeam: "Borussia Dortmund",
    homeScore: 0,
    awayScore: 0,
    status: "upcoming",
    date: new Date("2026-02-20T18:30:00"),
    league: "Bundesliga",
  },
  {
    id: 4,
    homeTeam: "Paris Saint-Germain",
    awayTeam: "Olympique Marseille",
    homeScore: 1,
    awayScore: 0,
    status: "live",
    date: new Date("2026-02-19T21:00:00"),
    league: "Ligue 1",
    minute: 34,
  },
  {
    id: 5,
    homeTeam: "AC Milan",
    awayTeam: "Inter Milan",
    homeScore: 2,
    awayScore: 2,
    status: "finished",
    date: new Date("2026-02-18T20:45:00"),
    league: "Serie A",
  },
  {
    id: 6,
    homeTeam: "Ajax",
    awayTeam: "Feyenoord",
    homeScore: 0,
    awayScore: 0,
    status: "upcoming",
    date: new Date("2026-02-21T14:30:00"),
    league: "Eredivisie",
  },
];

function StatusBadge({ status, minute }: { status: MatchStatus; minute?: number }) {
  return (
    <T>
      <Branch
        branch={status}
        live={
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            <Var>{minute}</Var>&apos;
          </span>
        }
        finished={
          <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full bg-neutral-800 text-neutral-400 border border-neutral-700">
            Final
          </span>
        }
        upcoming={
          <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
            Upcoming
          </span>
        }
      />
    </T>
  );
}

function MatchCard({ match }: { match: Match }) {
  const isUpcoming = match.status === "upcoming";
  return (
    <div className="border border-neutral-800 rounded-lg p-5 hover:border-neutral-700 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-medium text-neutral-500 uppercase tracking-wider">
          {match.league}
        </span>
        <StatusBadge status={match.status} minute={match.minute} />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex-1 text-right pr-4">
          <p className="text-sm font-medium text-neutral-200">{match.homeTeam}</p>
        </div>

        <div className="flex items-center gap-3 px-4">
          {isUpcoming ? (
            <span className="text-sm text-neutral-500">
              <T>vs</T>
            </span>
          ) : (
            <>
              <span className="text-xl font-bold text-neutral-100 tabular-nums">
                <Num>{match.homeScore}</Num>
              </span>
              <span className="text-neutral-600">-</span>
              <span className="text-xl font-bold text-neutral-100 tabular-nums">
                <Num>{match.awayScore}</Num>
              </span>
            </>
          )}
        </div>

        <div className="flex-1 pl-4">
          <p className="text-sm font-medium text-neutral-200">{match.awayTeam}</p>
        </div>
      </div>

      <div className="mt-4 text-center">
        <span className="text-xs text-neutral-500">
          <DateTime>{match.date}</DateTime>
        </span>
      </div>
    </div>
  );
}

export default async function Home() {
  const gt = await getGT();

  const liveMatches = matches.filter((m) => m.status === "live");
  const finishedMatches = matches.filter((m) => m.status === "finished");
  const upcomingMatches = matches.filter((m) => m.status === "upcoming");

  return (
    <div className="min-h-screen bg-neutral-950 font-sans text-neutral-200">
      <header className="border-b border-neutral-800 bg-neutral-950">
        <div className="max-w-3xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a
              href="https://generaltranslation.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-neutral-400 hover:text-neutral-200 transition-colors"
            >
              General Translation
            </a>
            <span className="text-neutral-700">/</span>
            <h1 className="text-sm font-semibold text-neutral-100">
              <T>Sports Scores</T>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/gt-examples/sports-scores"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-neutral-200 transition-colors"
              aria-label={gt("View on GitHub")}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            <LocaleSelector />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <T>
          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-neutral-100 mb-3">
              Live Scoreboard
            </h2>
            <p className="text-base text-neutral-400 max-w-xl leading-relaxed">
              Real-time match scores from leagues around the world. This example
              demonstrates locale-aware number formatting, date and time display,
              and status branching with General Translation.
            </p>
          </div>
        </T>

        {liveMatches.length > 0 && (
          <section className="mb-10">
            <h3 className="text-xs font-medium text-neutral-500 uppercase tracking-wider mb-4">
              <T>Live Now</T>
            </h3>
            <div className="space-y-3">
              {liveMatches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </section>
        )}

        {upcomingMatches.length > 0 && (
          <section className="mb-10">
            <h3 className="text-xs font-medium text-neutral-500 uppercase tracking-wider mb-4">
              <T>Upcoming</T>
            </h3>
            <div className="space-y-3">
              {upcomingMatches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </section>
        )}

        {finishedMatches.length > 0 && (
          <section className="mb-10">
            <h3 className="text-xs font-medium text-neutral-500 uppercase tracking-wider mb-4">
              <T>Completed</T>
            </h3>
            <div className="space-y-3">
              {finishedMatches.map((match) => (
                <MatchCard key={match.id} match={match} />
              ))}
            </div>
          </section>
        )}

        <T>
          <footer className="mt-16 pt-8 border-t border-neutral-800">
            <p className="text-xs text-neutral-600 text-center">
              This is an example application built with{" "}
              <a href="https://generaltranslation.com" className="underline hover:text-neutral-400" target="_blank" rel="noopener noreferrer">General Translation</a>{" "}
              to demonstrate internationalization with{" "}
              <a href="https://nextjs.org" className="underline hover:text-neutral-400" target="_blank" rel="noopener noreferrer">Next.js</a>.
              Scores shown are fictional. Learn more about{" "}
              <a href="https://generaltranslation.com/en-US/blog/multilingual-nextjs-seo" className="underline hover:text-neutral-400" target="_blank" rel="noopener noreferrer">multilingual SEO</a>.
            </p>
          </footer>
        </T>
      </main>
    </div>
  );
}
