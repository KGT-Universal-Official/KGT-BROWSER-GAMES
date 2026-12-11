import { useEffect, useRef } from 'react';
import { Search, ShieldCheck, X } from 'lucide-react';
import { resolveAssetUrl } from '../data/games';

export type NavTab = 'all' | 'featured' | 'recent' | 'favourites';

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/kgt_universal/',
    icon: '/assets/games/instagram-logo.png',
  },
  {
    name: 'Discord',
    href: 'https://discord.com/users/1550119945474547754',
    icon: '/assets/games/discord-logo.png',
  },
  {
    name: 'X',
    href: 'https://x.com/KGT_Universal',
    icon: '/assets/games/x-logo.png',
  },
];

interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  recentCount: number;
  favouritesCount: number;
}

export function Navbar({
  activeTab,
  onSelectTab,
  searchQuery,
  onSearchChange,
  recentCount,
  favouritesCount,
}: NavbarProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const tabs: { id: NavTab; label: string; count?: number }[] = [
    { id: 'all', label: 'All Games' },
    { id: 'featured', label: 'Featured' },
    { id: 'recent', label: 'Recently Played', count: recentCount },
    { id: 'favourites', label: 'Favourites', count: favouritesCount },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070B14]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:gap-6 lg:px-8">
        {/* Zone 1: Official KGT Universal Brand Logo */}
        <button
          type="button"
          onClick={() => {
            onSelectTab('all');
            onSearchChange('');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-cyan-400 rounded-md whitespace-nowrap shrink-0"
        >
          <img
            src={resolveAssetUrl('/assets/games/kgt-logo.png')}
            alt="KGT Universal Logo"
            className="h-9 w-9 rounded-lg border border-cyan-400/35 bg-black object-cover shadow-[0_0_18px_rgba(34,211,238,0.18)] shrink-0"
          />
          <div className="flex items-center gap-2.5">
            <span className="font-display text-base font-extrabold tracking-tight text-white sm:text-lg">
              KGT PC BROWSER GAMES
            </span>
            <span className="hidden 2xl:inline-flex items-center gap-1 rounded border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-300 uppercase">
              <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              KGT Universal
            </span>
          </div>
        </button>

        {/* Zone 2: Desktop Quick Navigation Tabs */}
        <nav aria-label="Portal views" className="hidden lg:flex items-center gap-5 xl:gap-6">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`relative flex items-center gap-1.5 py-1.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400 rounded ${
                  isActive
                    ? 'text-cyan-300'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                {typeof tab.count === 'number' && tab.count > 0 && (
                  <span className="font-mono text-xs tabular-nums text-cyan-300/90">
                    ({tab.count})
                  </span>
                )}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[13px] h-0.5 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.75)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Live Search & Compact Social Links */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative w-full max-w-[200px] sm:max-w-[240px] lg:max-w-[260px] shrink-0">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search games or genre..."
              aria-label="Search games by title or genre"
              className="w-full rounded-lg border border-white/12 bg-[#0C1220] py-2 pr-9 pl-9 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:border-cyan-400/70 focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-slate-400 hover:text-white"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-2.5 hidden -translate-y-1/2 rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:inline-block"
              >
                /
              </kbd>
            )}
          </div>

          <div className="hidden xl:flex items-center gap-1.5 border-l border-white/10 pl-2.5">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`KGT Universal on ${social.name}`}
                title={`Connect on ${social.name}`}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#0C1220] p-1.5 transition-all hover:border-cyan-400/50 hover:bg-cyan-500/10 focus-visible:outline-2 focus-visible:outline-cyan-400"
              >
                <img
                  src={resolveAssetUrl(social.icon)}
                  alt={social.name}
                  className="h-full w-full rounded object-contain"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Quick Tab Strip (scrollable single line, compact height) */}
      <nav
        aria-label="Mobile portal views"
        className="flex lg:hidden items-center gap-2 overflow-x-auto border-t border-white/8 px-4 py-2 no-scrollbar"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-cyan-500/18 text-cyan-300 border border-cyan-400/40'
                  : 'text-slate-300 hover:text-white border border-transparent'
              }`}
            >
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && tab.count > 0 && (
                <span className="font-mono text-[11px] tabular-nums opacity-90">
                  ({tab.count})
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
