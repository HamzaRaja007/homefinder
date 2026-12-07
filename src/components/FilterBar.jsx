import { useState } from 'react';
import {
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  Share2,
  Check,
  SlidersHorizontal,
} from 'lucide-react';
import {
  ALL_CITIES,
  MAX_PROPERTY_PRICE,
  MIN_PROPERTY_PRICE,
} from '../data/properties';
import { formatPrice } from '../utils/formatters';

export function FilterBar({
  filters,
  onUpdate,
  onReset,
  totalCount,
  activeFilterCount,
}) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      aria-label="Property filters"
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Search query */}
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={filters.q}
            onChange={(e) => onUpdate({ q: e.target.value })}
            placeholder="Search by title, neighborhood, or city..."
            aria-label="Search properties"
            className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F766E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
          />
        </div>

        {/* Sort & View controls */}
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={filters.sort}
            onChange={(e) => onUpdate({ sort: e.target.value })}
            aria-label="Sort properties"
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
          >
            <option value="newest">Sort: Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>

          <div
            className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1"
            role="group"
            aria-label="View mode"
          >
            <button
              type="button"
              onClick={() => onUpdate({ view: 'grid' })}
              aria-label="Grid view"
              aria-pressed={filters.view === 'grid'}
              className={`rounded-lg p-1.5 transition-colors ${
                filters.view === 'grid'
                  ? 'bg-white text-[#0F766E] shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onUpdate({ view: 'list' })}
              aria-label="List view"
              aria-pressed={filters.view === 'list'}
              className={`rounded-lg p-1.5 transition-colors ${
                filters.view === 'list'
                  ? 'bg-white text-[#0F766E] shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-[#0F766E] hover:text-[#0F766E]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4" />
                <span className="hidden sm:inline">Share</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Filter Grid */}
      <div className="mt-4 grid grid-cols-1 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* City */}
        <div>
          <label
            htmlFor="filter-city"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            City
          </label>
          <select
            id="filter-city"
            value={filters.city}
            onChange={(e) => onUpdate({ city: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-800 focus:border-[#0F766E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
          >
            <option value="all">All Cities</option>
            {ALL_CITIES.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        {/* Property Type */}
        <div>
          <label
            htmlFor="filter-type"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Property Type
          </label>
          <select
            id="filter-type"
            value={filters.type}
            onChange={(e) => onUpdate({ type: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-800 focus:border-[#0F766E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
          >
            <option value="all">All Types</option>
            <option value="house">House</option>
            <option value="apartment">Apartment</option>
            <option value="plot">Plot / Land</option>
          </select>
        </div>

        {/* Bedrooms */}
        <div>
          <label
            htmlFor="filter-beds"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Bedrooms
          </label>
          <select
            id="filter-beds"
            value={filters.beds}
            onChange={(e) => onUpdate({ beds: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm text-slate-800 focus:border-[#0F766E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
          >
            <option value="any">Any Bedrooms</option>
            <option value="1">1+ Bedrooms</option>
            <option value="2">2+ Bedrooms</option>
            <option value="3">3+ Bedrooms</option>
            <option value="4">4+ Bedrooms</option>
          </select>
        </div>

        {/* Max Price Slider */}
        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="filter-price"
              className="text-xs font-semibold uppercase tracking-wider text-slate-500"
            >
              Max Price
            </label>
            <span className="text-xs font-bold text-[#0F766E]">
              {filters.maxPrice >= MAX_PROPERTY_PRICE
                ? 'Any'
                : formatPrice(filters.maxPrice)}
            </span>
          </div>
          <input
            id="filter-price"
            type="range"
            min={MIN_PROPERTY_PRICE}
            max={MAX_PROPERTY_PRICE}
            step={50000}
            value={filters.maxPrice}
            onChange={(e) => onUpdate({ maxPrice: Number(e.target.value) })}
            className="range-teal mt-3 w-full"
          />
        </div>
      </div>

      {/* Status & Reset */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#0F766E]" />
          Showing <strong className="text-slate-900">{totalCount}</strong>{' '}
          {totalCount === 1 ? 'property' : 'properties'}
          {activeFilterCount > 0 && ` (${activeFilterCount} active filters)`}
        </span>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 font-semibold text-[#0F766E] hover:underline"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset filters
          </button>
        )}
      </div>
    </section>
  );
}
