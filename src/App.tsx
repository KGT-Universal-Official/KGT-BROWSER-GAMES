import { useMemo, useState } from 'react';
import {
  BookmarkCheck,
  ExternalLink,
  Flame,
  Gamepad2,
  Heart,
  History,
  Keyboard,
  Library,
  Monitor,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { GAMES, GENRES, GameEntry, GameGenre, resolveAssetUrl } from './data/games';
import { usePortalStorage } from './hooks/usePortalStorage';
import { Navbar, NavTab } from './components/Navbar';
import { HeroSpotlight } from './components/HeroSpotlight';
import { GameCard } from './components/GameCard';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('all');
  const [selectedGenre, setSelectedGenre] = useState<GameGenre | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const {
    recentlyPlayed,
    favourites,
    mobileNoticeDismissed,
    recordPlay,
    clearHistory,
    toggleFavourite,
    isFavourite,
    dismissMobileNotice,
  } = usePortalStorage();

  const gameById = useMemo(() => {
    const map = new Map<string, GameEntry>();
    for (const game of GAMES) {
      map.set(game.id, game);
    }
    return map;
  }, []);

  const spotlightGames = useMemo(
    () => GAMES.filter((g) => g.spotlight),
    []
  );

  const featuredGames = useMemo(
    () => GAMES.filter((g) => g.featured),
    []
  );

  const recentGames = useMemo(() => {
    return recentlyPlayed
      .map((entry) => gameById.get(entry.id))
      .filter((g): g is GameEntry => Boolean(g));
  }, [recentlyPlayed, gameById]);

  const favouriteGames = useMemo(() => {
    return favourites
      .map((id) => gameById.get(id))
      .filter((g): g is GameEntry => Boolean(g));
  }, [favourites, gameById]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredLibraryGames = useMemo(() => {
    let base = GAMES;
    if (activeTab === 'featured') {
      base = featuredGames;
    } else if (activeTab === 'recent') {
      base = recentGames;
    } else if (activeTab === 'favourites') {
      base = favouriteGames;
    }

    return base.filter((game) => {
      const matchesGenre =
        selectedGenre === 'All' || game.genre === selectedGenre;
      const matchesSearch =
        !normalizedQuery ||
        game.title.toLowerCase().includes(normalizedQuery) ||
        game.genre.toLowerCase().includes(normalizedQuery) ||
        game.tagline.toLowerCase().includes(normalizedQuery);
      return matchesGenre && matchesSearch;
    });
  }, [
    activeTab,
    featuredGames,
    recentGames,
    favouriteGames,
    selectedGenre,
    normalizedQuery,
  ]);

  const handleSelectTab = (tab: NavTab) => {
    setActiveTab(tab);
    if (tab !== 'all') {
      setSelectedGenre('All');
    }
  };

  const isDefaultAllBrowse =
    activeTab === 'all' && !normalizedQuery && selectedGenre === 'All';

  return (
    <div className="min-h-screen flex flex-col bg-[#070B14] text-slate-100">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        recentCount={recentGames.length}
        favouritesCount={favouriteGames.length}
      />

      {/* Friendly Mobile Compatibility Notice (shown only on mobile screens when not dismissed) */}
      {!mobileNoticeDismissed && (
        <div
          role="region"
          aria-label="PC browser compatibility notice"
          className="md:hidden border-b border-cyan-400/20 bg-cyan-950/35 px-4 py-3"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5 text-xs text-slate-200">
              <Monitor className="mt-0.5 h-4 w-4 text-cyan-300 shrink-0" aria-hidden="true" />
              <p className="leading-relaxed">
                <span className="font-semibold text-white">PC Recommended:</span>{' '}
                You can browse, search, and bookmark games smoothly on mobile, though these titles are built for Desktop/Laptop browsers with Keyboard &amp; Mouse or Controller.
              </p>
            </div>
            <button
              type="button"
              onClick={dismissMobileNotice}
              aria-label="Dismiss mobile notice"
              className="flex h-7 w-7 items-center justify-center rounded text-slate-400 hover:bg-white/10 hover:text-white shrink-0"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Hero Spotlight (visible on All Games when not actively searching) */}
      {activeTab === 'all' && !normalizedQuery && (
        <HeroSpotlight
          spotlightGames={spotlightGames}
          isFavourite={isFavourite}
          onToggleFavourite={toggleFavourite}
          onLaunch={recordPlay}
        />
      )}

      <main className="mx-auto w-full max-w-[1440px] flex-1 space-y-12 px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        {/* 1. Recently Played Section (auto-shown at top on default All Games view when history exists) */}
        {isDefaultAllBrowse && recentGames.length > 0 && (
          <section aria-labelledby="recently-played-heading" className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2.5">
                <History className="h-5 w-5 text-cyan-400 shrink-0" aria-hidden="true" />
                <h2
                  id="recently-played-heading"
                  className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
                >
                  Recently Played
                </h2>
                <span className="font-mono text-xs tabular-nums text-slate-400">
                  · {recentGames.length}
                </span>
              </div>

              <button
                type="button"
                onClick={clearHistory}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0C1220] px-3 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:border-rose-400/40 hover:text-rose-300 focus-visible:outline-2 focus-visible:outline-cyan-400"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Clear History
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {recentGames.map((game) => (
                <GameCard
                  key={`recent-${game.id}`}
                  game={game}
                  isFavourite={isFavourite(game.id)}
                  onToggleFavourite={toggleFavourite}
                  onLaunch={recordPlay}
                  compact
                />
              ))}
            </div>
          </section>
        )}

        {/* 2. Favourites Section (auto-shown on default All Games view when user has favourites) */}
        {isDefaultAllBrowse && favouriteGames.length > 0 && (
          <section aria-labelledby="favourites-heading" className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2.5">
                <Heart className="h-5 w-5 text-rose-400 fill-rose-400 shrink-0" aria-hidden="true" />
                <h2
                  id="favourites-heading"
                  className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
                >
                  Your Favourites
                </h2>
                <span className="font-mono text-xs tabular-nums text-slate-400">
                  · {favouriteGames.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleSelectTab('favourites')}
                className="text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
              >
                View Favourites Tab
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {favouriteGames.map((game) => (
                <GameCard
                  key={`fav-${game.id}`}
                  game={game}
                  isFavourite
                  onToggleFavourite={toggleFavourite}
                  onLaunch={recordPlay}
                  compact
                />
              ))}
            </div>
          </section>
        )}

        {/* 3. Featured & Trending PC Browser Games (shown on default All Games view) */}
        {isDefaultAllBrowse && (
          <section aria-labelledby="featured-heading" className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2.5">
                <Flame className="h-5 w-5 text-cyan-400 shrink-0" aria-hidden="true" />
                <h2
                  id="featured-heading"
                  className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
                >
                  Featured &amp; Trending PC Browser Games
                </h2>
                <span className="font-mono text-xs tabular-nums text-slate-400">
                  · {featuredGames.length}
                </span>
              </div>
              <p className="text-xs font-medium text-slate-400">
                Handpicked flagship titles · Click any card to play instantly
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {featuredGames.map((game) => (
                <GameCard
                  key={`featured-${game.id}`}
                  game={game}
                  isFavourite={isFavourite(game.id)}
                  onToggleFavourite={toggleFavourite}
                  onLaunch={recordPlay}
                />
              ))}
            </div>
          </section>
        )}

        {/* 4. Full Game Library / Filtered View with Genre Filter Bar */}
        <section aria-labelledby="library-heading" className="space-y-6">
          <div className="flex flex-col gap-4 border-b border-white/10 pb-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2.5">
              <Library className="h-5 w-5 text-cyan-400 shrink-0" aria-hidden="true" />
              <h2
                id="library-heading"
                className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl"
              >
                {activeTab === 'featured'
                  ? 'Featured PC Browser Games'
                  : activeTab === 'recent'
                  ? 'Recently Played History'
                  : activeTab === 'favourites'
                  ? 'Saved Favourites'
                  : 'Full Game Library'}
              </h2>
              <span className="font-mono text-xs tabular-nums text-slate-400">
                · {filteredLibraryGames.length}{' '}
                {filteredLibraryGames.length === 1 ? 'Title' : 'Titles'}
              </span>

              {activeTab === 'recent' && recentGames.length > 0 && (
                <button
                  type="button"
                  onClick={clearHistory}
                  className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0C1220] px-3 py-1 text-xs font-semibold text-slate-300 transition-colors hover:border-rose-400/40 hover:text-rose-300"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Clear History
                </button>
              )}
            </div>

            {/* Interactive Genre Filter Bar */}
            <div
              role="group"
              aria-label="Filter by genre"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 no-scrollbar"
            >
              <button
                type="button"
                onClick={() => setSelectedGenre('All')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedGenre === 'All'
                    ? 'bg-cyan-400 text-slate-950 font-bold'
                    : 'border border-white/10 bg-[#0C1220] text-slate-300 hover:border-cyan-400/40 hover:text-white'
                }`}
              >
                All Genres
              </button>
              {GENRES.map((genre) => {
                const isSelected = selectedGenre === genre;
                return (
                  <button
                    key={genre}
                    type="button"
                    onClick={() => setSelectedGenre(genre)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-cyan-400 text-slate-950 font-bold'
                        : 'border border-white/10 bg-[#0C1220] text-slate-300 hover:border-cyan-400/40 hover:text-white'
                    }`}
                  >
                    {genre}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Games Grid or Empty State */}
          {filteredLibraryGames.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {filteredLibraryGames.map((game) => (
                <GameCard
                  key={`library-${game.id}`}
                  game={game}
                  isFavourite={isFavourite(game.id)}
                  onToggleFavourite={toggleFavourite}
                  onLaunch={recordPlay}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#0C1220] px-6 py-16 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                {activeTab === 'favourites' ? (
                  <BookmarkCheck className="h-6 w-6" aria-hidden="true" />
                ) : activeTab === 'recent' ? (
                  <History className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Gamepad2 className="h-6 w-6" aria-hidden="true" />
                )}
              </div>
              <h3 className="font-display text-lg font-bold text-white">
                {activeTab === 'recent' && !normalizedQuery
                  ? 'No recently played games yet'
                  : activeTab === 'favourites' && !normalizedQuery
                  ? 'No favourite games saved yet'
                  : 'No matching games found'}
              </h3>
              <p className="mt-1.5 max-w-md text-sm text-slate-400">
                {activeTab === 'recent' && !normalizedQuery
                  ? 'Launch any game from the portal and your last 10 played titles will appear here automatically.'
                  : activeTab === 'favourites' && !normalizedQuery
                  ? 'Click the heart icon on any game card to pin your favourite PC browser titles here.'
                  : 'Try clearing your search query or switching back to All Genres to explore all 24 titles.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('all');
                  setSelectedGenre('All');
                  setSearchQuery('');
                }}
                className="mt-6 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-cyan-300"
              >
                Browse All 24 Games
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Official KGT Universal Footer */}
      <footer className="border-t border-white/10 bg-[#05080F]">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            {/* Brand & Official Badge + Connect With KGT Universal */}
            <div className="space-y-4 md:col-span-5">
              <div className="flex items-center gap-3">
                <img
                  src={resolveAssetUrl('/assets/games/kgt-logo.png')}
                  alt="KGT Universal Logo"
                  className="h-10 w-10 rounded-lg border border-cyan-400/35 bg-black object-cover shrink-0"
                />
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-display text-lg font-extrabold tracking-tight text-white">
                    KGT PC BROWSER GAMES
                  </span>
                  <span className="inline-flex items-center gap-1 rounded border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-300 uppercase">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    Official KGT Universal Portal
                  </span>
                </div>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-slate-400">
                Instant play, zero downloads, 100% free with unlimited playtime. Curated by KGT Universal for desktop and laptop web browsers.
              </p>

              {/* Connect With KGT Universal */}
              <div className="space-y-2.5 pt-1">
                <p className="text-xs font-bold tracking-wide text-slate-200">
                  Connect With KGT Universal
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href="https://www.instagram.com/kgt_universal/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#0C1220] px-3 py-2 text-xs font-semibold text-slate-200 transition-all hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
                  >
                    <img
                      src={resolveAssetUrl('/assets/games/instagram-logo.png')}
                      alt=""
                      aria-hidden="true"
                      className="h-4 w-4 rounded object-contain shrink-0"
                    />
                    <span>Instagram</span>
                    <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
                  </a>

                  <a
                    href="https://discord.com/users/1550119945474547754"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#0C1220] px-3 py-2 text-xs font-semibold text-slate-200 transition-all hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
                  >
                    <img
                      src={resolveAssetUrl('/assets/games/discord-logo.png')}
                      alt=""
                      aria-hidden="true"
                      className="h-4 w-4 rounded-full object-contain shrink-0"
                    />
                    <span>Discord</span>
                    <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
                  </a>

                  <a
                    href="https://x.com/KGT_Universal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-[#0C1220] px-3 py-2 text-xs font-semibold text-slate-200 transition-all hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
                  >
                    <img
                      src={resolveAssetUrl('/assets/games/x-logo.png')}
                      alt=""
                      aria-hidden="true"
                      className="h-4 w-4 rounded object-contain shrink-0"
                    />
                    <span>X</span>
                    <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* PC Control Tips */}
            <div className="space-y-2.5 md:col-span-4">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
                <Keyboard className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>PC Control &amp; Performance Tips</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-400">
                <li>Use WASD or Arrow keys with Mouse for 3D open-world and sandbox titles.</li>
                <li>Plug in a USB or Bluetooth gamepad for PS2/console web ports.</li>
                <li>Press F11 in your browser for full-screen desktop immersion.</li>
              </ul>
            </div>

            {/* Ad & Compatibility Disclaimer */}
            <div className="space-y-2.5 md:col-span-3">
              <p className="text-xs font-bold text-slate-200">Portal Notice</p>
              <p className="text-xs leading-relaxed text-slate-400">
                *Most games run without in-game ads; select external browser titles may display third-party ads.
              </p>
              <p className="font-mono text-[11px] text-slate-500">
                © {new Date().getFullYear()} KGT Universal. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
