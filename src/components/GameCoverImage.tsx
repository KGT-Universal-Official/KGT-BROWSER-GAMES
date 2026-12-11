import { useState } from 'react';
import { Car, Compass, Gamepad2, Swords, Box } from 'lucide-react';
import { GameEntry, GameGenre, resolveAssetUrl } from '../data/games';

interface GameCoverImageProps {
  game: GameEntry;
  className?: string;
  priority?: boolean;
}

function getGenrePosterTheme(genre: GameGenre) {
  switch (genre) {
    case 'Open World / GTA':
      return {
        gradient: 'from-[#0F172A] via-[#0B2239] to-[#082F49]',
        ring: 'border-cyan-400/25',
        glow: 'rgba(34, 211, 238, 0.24)',
        Icon: Compass,
      };
    case 'Action & Superhero':
      return {
        gradient: 'from-[#180A14] via-[#2D0E21] to-[#111827]',
        ring: 'border-rose-400/25',
        glow: 'rgba(244, 63, 94, 0.24)',
        Icon: Swords,
      };
    case 'Racing & Sports':
      return {
        gradient: 'from-[#081C24] via-[#0D2C3E] to-[#0F172A]',
        ring: 'border-sky-400/25',
        glow: 'rgba(56, 189, 248, 0.24)',
        Icon: Car,
      };
    case 'Sandbox & Classics':
    default:
      return {
        gradient: 'from-[#071E18] via-[#0B2D26] to-[#0F172A]',
        ring: 'border-emerald-400/25',
        glow: 'rgba(52, 211, 153, 0.22)',
        Icon: Box,
      };
  }
}

export function GameCoverImage({
  game,
  className = '',
  priority = false,
}: GameCoverImageProps) {
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = resolveAssetUrl(game.image);
  const theme = getGenrePosterTheme(game.genre);
  const GenreIcon = theme.Icon;

  if (!hasError) {
    return (
      <img
        src={resolvedSrc}
        alt={`${game.title} — ${game.genre} PC browser game cover`}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover object-center ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br ${theme.gradient} p-4 text-left select-none ${className}`}
    >
      {/* Subtle architectural grid & ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full blur-2xl"
        style={{ background: theme.glow }}
      />

      {/* Top Official Portal Stamp */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-semibold tracking-wider text-cyan-300/90 uppercase">
          KGT PC BROWSER GAMES
        </span>
        <Gamepad2 className="h-4 w-4 text-slate-300/80 shrink-0" aria-hidden="true" />
      </div>

      {/* Center Genre Emblem */}
      <div className="relative z-10 my-auto flex flex-col items-start gap-3 py-4">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl border ${theme.ring} bg-slate-950/50 backdrop-blur-xs`}
        >
          <GenreIcon className="h-6 w-6 text-cyan-300" aria-hidden="true" />
        </div>
        <div className="space-y-1.5">
          <p className="text-[11px] font-medium text-slate-300/80">
            {game.genre}
          </p>
          <h3 className="font-display text-xl leading-tight font-extrabold tracking-tight text-white uppercase sm:text-2xl">
            {game.title}
          </h3>
        </div>
      </div>

      {/* Bottom Official Seal */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-2.5 text-[10px] font-medium text-slate-400">
        <span>Instant Browser Play</span>
        <span className="font-mono text-cyan-300">KGT UNIVERSAL</span>
      </div>
    </div>
  );
}
