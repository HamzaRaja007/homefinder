import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Building2, Heart, Menu, X, Phone } from 'lucide-react';

export function Navbar({ favoriteCount }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium tracking-wide transition-colors duration-200 px-3 py-2 rounded-lg ${
      isActive
        ? 'text-[#0F766E] bg-[#0F766E]/10'
        : 'text-slate-600 hover:text-[#0F766E] hover:bg-slate-100/80'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F766E] text-white shadow-sm">
            <Building2 className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-bold tracking-wider text-slate-900">
            HomeFinder
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/listings" className={navLinkClass}>
            Listings
          </NavLink>
          <NavLink to="/saved" className={navLinkClass}>
            <span className="inline-flex items-center gap-1.5">
              <Heart className="h-4 w-4" />
              Saved
              {favoriteCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0F766E] px-1.5 text-[11px] font-semibold text-white">
                  {favoriteCount}
                </span>
              )}
            </span>
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact Agent
          </NavLink>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#115E59] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
          >
            <Phone className="h-4 w-4" />
            Book Viewing
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            <NavLink
              to="/"
              end
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              Home
            </NavLink>
            <NavLink
              to="/listings"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              Listings
            </NavLink>
            <NavLink
              to="/saved"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              <span className="inline-flex items-center gap-2">
                <Heart className="h-4 w-4" />
                Saved Properties
                {favoriteCount > 0 && (
                  <span className="rounded-full bg-[#0F766E] px-2 py-0.5 text-xs font-semibold text-white">
                    {favoriteCount}
                  </span>
                )}
              </span>
            </NavLink>
            <NavLink
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className={navLinkClass}
            >
              Contact Agent
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}
