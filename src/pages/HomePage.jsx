import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, Search, ShieldCheck, Sparkles, TrendingUp } from 'lucide-react';
import { ALL_CITIES, CITIES, PROPERTIES } from '../data/properties';
import { PropertyCard } from '../components/PropertyCard';

export function HomePage({ isFavorite, onToggleFavorite }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('all');
  const [type, setType] = useState('all');

  const featuredProperties = PROPERTIES.filter((p) => p.featured).slice(0, 6);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (city !== 'all') params.set('city', city);
    if (type !== 'all') params.set('type', type);
    const qs = params.toString();
    navigate(qs ? `/listings?${qs}` : '/listings');
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80"
          alt="Modern architectural residence"
          className="absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/55 to-slate-900/85" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#99F6E4] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
              Curated Real Estate Discovery
            </span>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Find a Place That Feels Unmistakably Yours
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Explore architectural homes, skyline lofts, and buildable coastal or mountain land across top U.S. cities.
            </p>
          </div>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="mt-8 rounded-2xl border border-white/20 bg-white/95 p-3 shadow-2xl backdrop-blur-md sm:p-4"
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
              <div className="relative md:col-span-5">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Neighborhood, title, or keyword..."
                  aria-label="Search keyword"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                />
              </div>

              <div className="md:col-span-3">
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  aria-label="Select city"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-800 focus:border-[#0F766E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                >
                  <option value="all">All Cities</option>
                  {ALL_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  aria-label="Select property type"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-sm text-slate-800 focus:border-[#0F766E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
                >
                  <option value="all">All Types</option>
                  <option value="house">House</option>
                  <option value="apartment">Apartment</option>
                  <option value="plot">Plot</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#115E59] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                >
                  Search
                </button>
              </div>
            </div>
          </form>

          {/* Quick stats */}
          <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-300">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#14B8A6]" />
              Verified Listings
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#14B8A6]" />
              {ALL_CITIES.length} Premier Markets
            </span>
            <span className="inline-flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#14B8A6]" />
              {PROPERTIES.length} Curated Properties
            </span>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0F766E]">
              Handpicked Portfolio
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-slate-900">
              Featured Properties
            </h2>
          </div>
          <Link
            to="/listings"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:underline"
          >
            View all {PROPERTIES.length} listings <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              isFavorite={isFavorite(property.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </section>

      {/* Explore by City */}
      <section className="border-y border-slate-200/80 bg-[#F0FDFA]/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#0F766E]">
              Destinations
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-slate-900">
              Explore by City
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Select a market to browse available houses, apartments, and buildable plots.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CITIES.map((item) => {
              const count = PROPERTIES.filter((p) => p.city === item.name).length;
              return (
                <Link
                  key={item.name}
                  to={`/listings?city=${encodeURIComponent(item.name)}`}
                  className="group relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-900 shadow-sm"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl font-bold">{item.name}</h3>
                      <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold backdrop-blur-sm">
                        {count} {count === 1 ? 'listing' : 'listings'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-200">{item.tagline}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Advisory CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-slate-900 px-8 py-12 text-white shadow-lg md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">
              Looking for Off-Market Guidance?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Our local specialists arrange private showings, neighborhood briefings, and custom land evaluations tailored to your criteria.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0F766E] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#14B8A6] hover:text-slate-950"
          >
            Connect with an Agent <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
