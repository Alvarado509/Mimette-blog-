import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Bookmark, Menu, Search, X } from 'lucide-react';
import { BrandWordmark } from './BrandWordmark';
import { useSavedRecipesContext } from './SavedRecipesContext';
import { SafeImage } from './SafeImage';
import { CATEGORIES } from '../data/categories';

const NAV_LINKS = [
  { to: '/recipes', label: 'Recipes' },
  { to: '/articles', label: 'Articles' },
  { to: '/meal-plans', label: 'Meal Plans' },
  { to: '/about', label: 'About' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { savedSlugs } = useSavedRecipesContext();

  // Close menus on navigation
  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  // Lock page scrolling while mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  // Close on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
    setSearchOpen(false);
    setMobileOpen(false);
  };

  const handleEbookJump = () => {
    setMobileOpen(false);
    navigate('/guide');
  };

  const mobileDrawer =
    mobileOpen && typeof document !== 'undefined'
      ? createPortal(
          <div
            className="no-print fixed inset-0 z-[100] md:hidden flex"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div
              className="fixed inset-0 bg-[#302824]/45 animate-mimette-backdrop"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <aside className="relative z-10 w-[86%] max-w-[360px] h-[100dvh] bg-[#FFFCF8] border-r border-[#EAE3DC] shadow-2xl flex flex-col overflow-y-auto animate-mimette-drawer">
              <div className="px-6 h-16 shrink-0 flex items-center justify-between border-b border-[#EAE3DC] bg-[#FFFCF8]">
                <Link to="/" onClick={() => setMobileOpen(false)}>
                  <BrandWordmark className="text-[1.55rem]" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-11 h-11 flex items-center justify-center rounded-full text-[#302824] hover:bg-[#F8E3DA]/60 -mr-2 cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" strokeWidth={1.8} />
                </button>
              </div>

              {/* Search inside drawer */}
              <div className="px-6 pt-5 pb-3">
                <form onSubmit={handleSearchSubmit} role="search" className="relative">
                  <Search
                    className="w-4 h-4 text-[#776D66] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={1.8}
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search recipes, ingredients..."
                    className="w-full bg-white border border-[#EAE3DC] rounded-full pl-10 pr-4 py-2.5 text-[14px] text-[#302824] placeholder:text-[#776D66] focus:border-[#B83A50] focus:outline-none"
                  />
                </form>
              </div>

              {/* Primary nav */}
              <nav className="px-6 py-3 flex flex-col" aria-label="Mobile primary links">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `py-3.5 font-serif text-[1.4rem] leading-tight border-b border-[#EAE3DC]/80 flex items-center justify-between transition-colors ${
                        isActive ? 'text-[#B83A50] italic' : 'text-[#302824] hover:text-[#B83A50]'
                      }`
                    }
                  >
                    <span>{link.label}</span>
                  </NavLink>
                ))}
                <Link
                  to="/saved"
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 flex items-center justify-between font-serif text-[1.4rem] leading-tight text-[#302824] hover:text-[#B83A50] border-b border-[#EAE3DC]/80 transition-colors"
                >
                  <span>Saved Recipes</span>
                  <span className="font-sans text-[12px] font-medium text-[#792B3D] tabular-nums">
                    {savedSlugs.length > 0 ? `${savedSlugs.length} saved` : ''}
                  </span>
                </Link>
              </nav>

              {/* Category thumbnails */}
              <div className="px-6 pt-5 pb-6">
                <p className="text-[12px] font-medium tracking-[0.06em] uppercase text-[#776D66] mb-3.5">
                  Browse by category
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/category/${cat.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2.5 p-1.5 rounded-md hover:bg-[#F8E3DA]/45 transition-colors"
                    >
                      <SafeImage
                        src={cat.image}
                        alt={cat.imageAlt}
                        fallbackTitle={cat.name}
                        className="w-10 h-10 rounded-full object-cover shrink-0 border border-[#EAE3DC]"
                      />
                      <span className="text-[13px] font-medium text-[#302824] leading-tight">
                        {cat.name}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Drawer ebook invite */}
              <div className="mt-auto px-6 pb-8 pt-4 border-t border-[#EAE3DC] bg-[#F8E3DA]/45">
                <p className="font-serif text-[1.1rem] text-[#302824] mb-1">
                  Free weeknight cookbook
                </p>
                <p className="text-[13px] text-[#776D66] mb-3.5 leading-relaxed">
                  24 calm, approachable recipes straight from the Mimette kitchen.
                </p>
                <button
                  type="button"
                  onClick={handleEbookJump}
                  className="w-full py-2.5 px-4 rounded-sm bg-[#B83A50] text-white text-[13px] font-medium hover:bg-[#792B3D] transition-colors cursor-pointer"
                >
                  Get the free guide
                </button>
              </div>
            </aside>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <div className="no-print sticky top-0 z-40 bg-[#FFFCF8]">
        {announcementVisible && (
          <div className="border-b border-[#EAE3DC] bg-[#F8E3DA] text-[#302824]">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-4 text-[12px] sm:text-[13px]">
              <div className="flex-1 text-center truncate">
                <span className="text-[#302824]">Featured this week: </span>
                <Link
                  to="/articles/high-protein-dinners-youll-actually-look-forward-to"
                  className="font-medium text-[#792B3D] underline underline-offset-4 decoration-[#B83A50]/60 hover:text-[#B83A50] transition-colors"
                >
                  15 High-Protein Dinners You’ll Actually Look Forward To
                </Link>
              </div>
              <button
                type="button"
                onClick={() => setAnnouncementVisible(false)}
                aria-label="Dismiss announcement"
                className="p-1 text-[#776D66] hover:text-[#302824] shrink-0 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        <header className="border-b border-[#EAE3DC] bg-[#FFFCF8]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-6">
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="md:hidden inline-flex items-center justify-center w-10 h-10 -ml-2 text-[#302824] hover:text-[#B83A50] rounded-full hover:bg-[#F8E3DA]/45 transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" strokeWidth={1.8} />
              </button>
              <Link to="/" aria-label="Mimette home" className="py-1 shrink-0">
                <BrandWordmark className="text-[1.65rem] sm:text-[1.85rem]" />
              </Link>
            </div>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#302824]"
            >
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `whitespace-nowrap shrink-0 py-1 border-b transition-colors ${
                      isActive
                        ? 'text-[#792B3D] border-[#B83A50]'
                        : 'text-[#302824] border-transparent hover:text-[#B83A50] hover:border-[#B83A50]/40'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label="Search recipes and articles"
                aria-expanded={searchOpen}
                className="inline-flex items-center justify-center w-10 h-10 text-[#302824] hover:text-[#B83A50] hover:bg-[#F8E3DA]/40 transition-colors rounded-full cursor-pointer"
              >
                {searchOpen ? (
                  <X className="w-5 h-5" strokeWidth={1.7} />
                ) : (
                  <Search className="w-[18px] h-[18px]" strokeWidth={1.8} />
                )}
              </button>

              <Link
                to="/saved"
                aria-label={`Saved recipes (${savedSlugs.length})`}
                className="inline-flex items-center gap-1.5 h-10 px-2 text-[#302824] hover:text-[#B83A50] hover:bg-[#F8E3DA]/40 transition-colors rounded-full whitespace-nowrap shrink-0"
              >
                <Bookmark
                  className="w-[18px] h-[18px]"
                  strokeWidth={1.8}
                  fill={savedSlugs.length > 0 ? '#B83A50' : 'none'}
                  stroke={savedSlugs.length > 0 ? '#B83A50' : 'currentColor'}
                />
                {savedSlugs.length > 0 && (
                  <span className="text-[12px] font-medium tabular-nums text-[#792B3D]">
                    {savedSlugs.length}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {searchOpen && (
            <div className="border-t border-[#EAE3DC] bg-[#FFFCF8]">
              <form
                onSubmit={handleSearchSubmit}
                className="max-w-[780px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-3"
                role="search"
              >
                <Search className="w-4 h-4 text-[#776D66] shrink-0" strokeWidth={1.7} />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search recipes, ingredients (lemon, salmon, ricotta), or categories..."
                  autoFocus
                  className="flex-1 min-w-0 bg-transparent text-[15px] text-[#302824] placeholder:text-[#776D66]/80 py-2 border-b border-[#EAE3DC] focus:border-[#B83A50] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2 text-[13px] font-medium text-white bg-[#B83A50] hover:bg-[#792B3D] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Search
                </button>
              </form>
            </div>
          )}
        </header>
      </div>

      {mobileDrawer}
    </>
  );
}
