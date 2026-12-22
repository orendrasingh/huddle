import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { DonateButton, DONATE_URL } from "@/components/Donate";
import { Logo } from "@/components/live/Visuals";
import { ANSWER_COLORS, ANSWER_SHAPES, TYPE_META } from "@/lib/game";
import { play } from "@/lib/sound";
import { useUser } from "@/lib/use-auth";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "huddle — Free Kahoot, Mentimeter & AhaSlides Alternative" },
      { name: "description", content: "The free, open-source alternative to Kahoot, Mentimeter & AhaSlides. Run live quizzes, polls, word clouds & slides with no paywalls or player caps." },
      { property: "og:title", content: "huddle — Free Kahoot, Mentimeter & AhaSlides Alternative" },
      { property: "og:description", content: "The free, open-source alternative to Kahoot, Mentimeter & AhaSlides. Run live quizzes, polls, word clouds & slides with no paywalls or player caps." },
    ],
  }),
  component: Home,
});

function Home() {
  const [pin, setPin] = useState("");
  const navigate = useNavigate();
  const { user } = useUser();
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Logo />
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/orendrasingh/huddle"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="huddle on GitHub"
            title="View on GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-secondary"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </a>
          <a
            href="https://github.com/orendrasingh/huddle"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Star huddle on GitHub"
            title="Star huddle on GitHub"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold hover:bg-secondary"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M12 2.5l2.92 5.92 6.54.95-4.73 4.61 1.12 6.51L12 17.44l-5.85 3.05 1.12-6.51L2.54 9.37l6.54-.95L12 2.5z" />
            </svg>
            <span className="hidden sm:inline">Star</span>
          </a>
          <DonateButton label="Sponsor" className="hidden sm:inline-flex" />
          {user ? (
            <Link to="/dashboard" className="rounded-full px-4 py-2 font-bold hover:bg-secondary">My sessions</Link>
          ) : (
            <Link to="/auth" className="rounded-full px-4 py-2 font-bold hover:bg-secondary">Sign in</Link>
          )}
          <Link to={user ? "/dashboard" : "/create"} className="chunky rounded-full bg-card px-5 py-2 font-bold">
            Host a session
          </Link>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-8 lg:grid-cols-[1.1fr_1fr]">
        <section>
          <p className="mb-4 inline-block rounded-full border-2 border-ink bg-accent px-3 py-1 text-sm font-bold">
            Free & open source · no sign-up to play
          </p>
          <h1 className="font-display text-5xl font-extrabold leading-[0.95] sm:text-7xl">
            Get the whole room <span className="text-primary">talking</span>.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-muted-foreground">
            Slides, trivia, polls, word clouds and more for team all-hands, birthday parties, workshops and community nights. Everyone joins from their phone in seconds.
          </p>

          <form
            className="card-ink mt-8 flex max-w-md flex-col gap-3 rounded-3xl p-4 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              if (pin.length === 6) {
                play("tap");
                navigate({ to: "/join", search: { pin } });
              }
            }}
          >
            <input
              inputMode="numeric"
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="Game PIN"
              aria-label="Game PIN"
              className="min-w-0 flex-1 rounded-2xl border-2 border-ink bg-background px-4 py-3 text-center font-display text-2xl font-bold tracking-[0.3em] outline-none focus:ring-4 focus:ring-ring/30"
            />
            <button type="submit" disabled={pin.length !== 6} className="chunky rounded-2xl bg-primary px-6 py-3 font-display text-lg font-bold text-primary-foreground">
              Join
            </button>
          </form>
        </section>

        <section className="relative">
          <div className="card-ink rotate-1 rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="rounded-full bg-secondary px-3 py-1 text-sm font-bold">⚡ Trivia · 0:12</span>
              <span className="text-sm font-semibold text-muted-foreground">24 answered</span>
            </div>
            <p className="mb-5 font-display text-2xl font-bold">Which planet has the most moons?</p>
            <div className="grid grid-cols-2 gap-3">
              {["Earth", "Saturn", "Mars", "Venus"].map((o, i) => (
                <div key={o} className={cn("chunky flex items-center gap-2 rounded-2xl px-4 py-4 font-bold text-on-answer", ANSWER_COLORS[i])}>
                  <span>{ANSWER_SHAPES[i]}</span>
                  {o}
                </div>
              ))}
            </div>
          </div>
          <div className="card-ink absolute -bottom-8 -left-4 -rotate-3 rounded-2xl px-4 py-3 font-display font-bold animate-floaty">
            🔥 3 streak · +1,340
          </div>
        </section>
      </main>

      <section className="mx-auto grid max-w-6xl gap-5 px-6 pb-24 sm:grid-cols-3">
        {Object.entries(TYPE_META).map(([k, m]) => (
          <div key={k} className="card-ink rounded-3xl p-6">
            <div className="text-4xl">{m.emoji}</div>
            <h2 className="mt-3 font-display text-2xl font-extrabold">{m.label}</h2>
            <p className="mt-1 text-muted-foreground">{m.blurb}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="card-ink flex flex-col items-start gap-5 rounded-3xl bg-accent p-8 sm:flex-row sm:items-center">
          <div className="text-5xl">💛</div>
          <div className="flex-1">
            <h2 className="font-display text-3xl font-extrabold">Free forever, powered by people like you</h2>
            <p className="mt-1 max-w-2xl">No ads, no paywalls, no tracking. huddle is open source and runs on community support. If it made your event better, consider sponsoring.</p>
          </div>
          <a href={DONATE_URL} target="_blank" rel="noopener noreferrer" className="chunky rounded-full bg-btn px-6 py-3 font-display text-lg font-bold text-btn-foreground">Sponsor huddle</a>
        </div>
      </section>

      <footer className="mx-auto flex max-w-6xl flex-col items-center gap-4 border-t-2 border-ink/10 px-6 py-10 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="text-sm text-muted-foreground">Free & open source</span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/orendrasingh/huddle"
            target="_blank"
            rel="noopener noreferrer"
            className="chunky inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-bold hover:bg-accent"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
            Source code
          </a>
          <a
            href="https://github.com/orendrasingh/huddle"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Star huddle on GitHub"
            className="chunky inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-bold hover:bg-accent"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M12 2.5l2.92 5.92 6.54.95-4.73 4.61 1.12 6.51L12 17.44l-5.85 3.05 1.12-6.51L2.54 9.37l6.54-.95L12 2.5z" />
            </svg>
            Star on GitHub
          </a>
          <a href={DONATE_URL} target="_blank" rel="noopener noreferrer" className="rounded-full px-3 py-2 text-sm font-bold hover:bg-secondary">
            💛 Sponsor
          </a>
        </div>
      </footer>
    </div>
  );
}
