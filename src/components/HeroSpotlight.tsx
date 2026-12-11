import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Heart,
  Monitor,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { GameEntry } from '../data/games';
import { GameCoverImage } from './GameCoverImage';

interface HeroSpotlightProps {
  spotlightGames: GameEntry[];
  isFavourite: (id: string) => boolean;
  onToggleFavourite: (id: string) => void;
  onLaunch: (id: string) => void;
}

export function HeroSpotlight({
  spotlightGames,
  isFavourite,
  onToggleFavourite,
  onLaunch,
}: HeroSpotlightProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = spotlightGames.length;
  const activeGame = spotlightGames[activeIndex] ?? spotlightGames[0];

  useEffect(() => {
    if (count <= 1 || isPaused) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [count, isPaused]);

  if (!activeGame) return null;

  const fav = isFavourite(activeGame.id);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % count);

  const highlights = [
    {
      icon: Zap,
      title: 'Instant Play, Zero Downloads',
      detail: 'Browser Games ready in one click',
    },
    {
      icon: Sparkles,
      title: '100% Free to Play',
      detail: 'No subscriptions or paywalls',
    },
    {
      icon: ShieldCheck,
      title: 'Ad-Free Gameplay*',
      detail: 'Some external games may show ads',
    },
    {
      icon: Clock,
      title: 'Unlimited Playtime',
      detail: 'Zero session limits or timers',
    },
    {
      icon: Monitor,
      title: 'PC Recommended',
      detail: 'Keyboard, Mouse & Controller',
    },
  ];

  return (
    <section
      aria-label="Featured game spotlight"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden border-b border-white/10 bg-[#070B14]"
    >
      {/* Subtle atmospheric cyan/cobalt radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[460px] w-[620px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 h-[380px] w-[480px] rounded-full bg-blue-600/12 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        {/* Main Spotlight 2-Column Stage */}
        <div className="grid grid-cols-1 items-stretch gap-8 rounded-2xl border border-white/10 bg-[#0C1220]/90 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10">
          {/* Left Column: Editorial Spotlight Info & Direct Launch */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            <div className="space-y-5">
              {/* Official Spotlight Kicker + Slide Switcher Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-cyan-300">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>KGT Universal Official Spotlight</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="font-mono tabular-nums text-slate-400">
                    0{activeIndex + 1} / 0{count}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous spotlight game"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#070B14] text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next spotlight game"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#070B14] text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Game Title & Genre */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                  <span className="text-cyan-300">{activeGame.genre}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeGame.controlsHint}</span>
                  <span aria-hidden="true">·</span>
                  <span>PC Recommended</span>
                </div>

                <h1 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] font-extrabold tracking-tight text-white [text-wrap:balance]">
                  {activeGame.title}
                </h1>

                <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  {activeGame.tagline}
                </p>
              </div>
            </div>

            {/* Primary CTA & Spotlight Switcher Selector */}
            <div className="space-y-6 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={activeGame.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onLaunch(activeGame.id)}
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-extrabold tracking-wide text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.3)] transition-all duration-150 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 whitespace-nowrap"
                >
                  PLAY NOW
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onToggleFavourite(activeGame.id)}
                  aria-pressed={fav}
                  className={`inline-flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-cyan-400 ${
                    fav
                      ? 'border-rose-400/50 bg-rose-500/15 text-rose-300'
                      : 'border-white/15 bg-[#070B14] text-slate-200 hover:border-cyan-400/50 hover:text-white'
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${fav ? 'fill-rose-400 text-rose-400' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{fav ? 'Saved in Favourites' : 'Add to Favourites'}</span>
                </button>
              </div>

              {/* Spotlight Title Selector Tabs */}
              <div
                role="tablist"
                aria-label="Select spotlight title"
                className="grid grid-cols-2 gap-2 border-t border-white/10 pt-4 sm:grid-cols-4"
              >
                {spotlightGames.map((game, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={game.id}
                      role="tab"
                      aria-selected={isCurrent}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`group flex flex-col items-start rounded-lg border px-3 py-2 text-left transition-all ${
                        isCurrent
                          ? 'border-cyan-400/50 bg-cyan-500/12 text-white'
                          : 'border-white/8 bg-[#070B14]/60 text-slate-400 hover:border-white/20 hover:text-slate-200'
                      }`}
                    >
                      <span className="font-mono text-[10px] font-semibold text-cyan-300/80">
                        0{idx + 1}
                      </span>
                      <span className="mt-0.5 w-full truncate text-xs font-semibold">
                        {game.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Strict 4:5 Portrait Spotlight Cover */}
          <div className="flex items-center justify-center lg:col-span-5">
            <a
              href={activeGame.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onLaunch(activeGame.id)}
              aria-label={`Launch ${activeGame.title}`}
              className="group relative block w-full max-w-[320px] aspect-[4/5] overflow-hidden rounded-xl border border-cyan-400/30 bg-[#070B14] shadow-[0_20px_50px_-15px_rgba(34,211,238,0.28)] transition-transform duration-200 hover:-translate-y-1 sm:max-w-[340px]"
            >
              <GameCoverImage
                game={activeGame}
                priority
                className="transition-transform duration-300 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B14]/85 via-transparent to-transparent opacity-80"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-200">
                  Click to Teleport
                </span>
                <span className="inline-flex items-center gap-1 rounded bg-cyan-400 px-2.5 py-1 text-xs font-extrabold text-slate-950">
                  PLAY
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </span>
              </div>
            </a>
          </div>
        </div>

        {/* Key Value Proposition Highlight Strip */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-xl border border-white/8 bg-[#0C1220]/75 px-4 py-3.5"
              >
                <Icon
                  className="mt-0.5 h-4 w-4 text-cyan-400 shrink-0"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-100 leading-snug">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400 leading-snug">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
