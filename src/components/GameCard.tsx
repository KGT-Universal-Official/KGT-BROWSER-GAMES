import type { MouseEvent } from 'react';
import { ExternalLink, Heart, Monitor } from 'lucide-react';
import { GameEntry } from '../data/games';
import { GameCoverImage } from './GameCoverImage';

interface GameCardProps {
  game: GameEntry;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
  onLaunch: (id: string) => void;
  compact?: boolean;
}

export function GameCard({
  game,
  isFavourite,
  onToggleFavourite,
  onLaunch,
  compact = false,
}: GameCardProps) {
  const handleFavouriteClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleFavourite(game.id);
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0C1220] transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:shadow-[0_12px_30px_-10px_rgba(34,211,238,0.22)]">
      {/* Main Direct Teleport Anchor */}
      <a
        href={game.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onLaunch(game.id)}
        aria-label={`Play ${game.title} in browser (opens external game)`}
        className="flex flex-1 flex-col focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-400"
      >
        {/* Strict 4:5 Portrait Cover Frame */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#090E1A]">
          <GameCoverImage
            game={game}
            className="transition-transform duration-300 ease-out group-hover:scale-105"
          />

          {/* Measured contrast scrim at top & bottom for legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#070B14]/75 via-[#070B14]/25 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0C1220] via-[#0C1220]/45 to-transparent"
          />

          {/* Top-left subtle PC Recommended marker (uncluttered, crisp) */}
          <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-1.5 rounded-md bg-[#070B14]/80 px-2 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-xs border border-white/10">
            <Monitor className="h-3 w-3 text-cyan-400 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">PC Recommended</span>
          </div>
        </div>

        {/* Card Metadata & Action Footer */}
        <div className={`flex flex-1 flex-col justify-between gap-3 ${compact ? 'p-3.5' : 'p-4'}`}>
          <div className="space-y-1.5">
            {/* Unboxed metadata with typographic separator */}
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
              <span className="truncate text-cyan-300/90">{game.genre}</span>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap">Free</span>
            </div>

            <h3
              className={`font-display font-bold tracking-tight text-slate-50 transition-colors group-hover:text-cyan-300 line-clamp-2 ${
                compact ? 'text-base leading-snug' : 'text-[17px] leading-snug'
              }`}
            >
              {game.title}
            </h3>
          </div>

          {/* PLAY NOW CTA strip */}
          <div className="flex items-center justify-between border-t border-white/8 pt-3">
            <span className="text-[11px] font-medium text-slate-400 truncate pr-2">
              {game.controlsHint}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-cyan-500/12 px-2.5 py-1.5 text-xs font-bold tracking-wide text-cyan-300 transition-colors group-hover:bg-cyan-400 group-hover:text-slate-950 whitespace-nowrap shrink-0">
              PLAY NOW
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </a>

      {/* Non-blocking Favourite Toggle Button (positioned cleanly over top-right) */}
      <button
        type="button"
        onClick={handleFavouriteClick}
        aria-label={isFavourite ? `Remove ${game.title} from favourites` : `Add ${game.title} to favourites`}
        aria-pressed={isFavourite}
        className={`absolute top-2 right-2 z-20 flex h-10 w-10 items-center justify-center rounded-lg border backdrop-blur-xs transition-all duration-150 focus-visible:outline-2 focus-visible:outline-cyan-400 ${
          isFavourite
            ? 'border-rose-400/50 bg-rose-500/20 text-rose-400 shadow-[0_0_16px_rgba(244,63,94,0.3)]'
            : 'border-white/15 bg-[#070B14]/75 text-slate-300 hover:border-cyan-400/50 hover:text-white'
        }`}
      >
        <Heart
          className={`h-4 w-4 transition-transform duration-150 ${
            isFavourite ? 'fill-rose-400 scale-110' : ''
          }`}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
