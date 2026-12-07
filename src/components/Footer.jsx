import { Link } from 'react-router-dom';
import { Building2, Mail, MapPin, Phone } from 'lucide-react';
import { ALL_CITIES } from '../data/properties';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F766E] text-white">
                <Building2 className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-bold tracking-wider">
                HomeFinder
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Curated architectural homes, urban lofts, and buildable land across premier U.S. markets.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/listings" className="hover:text-[#14B8A6] transition-colors">
                  All Properties
                </Link>
              </li>
              <li>
                <Link to="/listings?type=house" className="hover:text-[#14B8A6] transition-colors">
                  Houses
                </Link>
              </li>
              <li>
                <Link to="/listings?type=apartment" className="hover:text-[#14B8A6] transition-colors">
                  Apartments
                </Link>
              </li>
              <li>
                <Link to="/listings?type=plot" className="hover:text-[#14B8A6] transition-colors">
                  Land &amp; Plots
                </Link>
              </li>
              <li>
                <Link to="/saved" className="hover:text-[#14B8A6] transition-colors">
                  Saved Properties
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
              Top Cities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {ALL_CITIES.map((city) => (
                <li key={city}>
                  <Link
                    to={`/listings?city=${encodeURIComponent(city)}`}
                    className="hover:text-[#14B8A6] transition-colors"
                  >
                    {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
              Concierge Desk
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#14B8A6]" />
                <span>450 Sutter St, San Francisco, CA</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#14B8A6]" />
                <span>+1 (800) 555-0199</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#14B8A6]" />
                <span>concierge@homefinder.io</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} HomeFinder Real Estate. All rights reserved.</p>
          <p>Built with React, Vite &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
