import { usePropertyFilters } from '../hooks/usePropertyFilters';
import { FilterBar } from '../components/FilterBar';
import { PropertyCard } from '../components/PropertyCard';
import { PropertySkeleton } from '../components/PropertySkeleton';
import { EmptyState } from '../components/EmptyState';
import { Pagination } from '../components/Pagination';

export function ListingsPage({ isFavorite, onToggleFavorite }) {
  const {
    filters,
    updateFilter,
    resetFilters,
    paginatedProperties,
    totalCount,
    totalPages,
    activeFilterCount,
    isLoading,
  } = usePropertyFilters();

  const handlePageChange = (nextPage) => {
    updateFilter({ page: nextPage });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#0F766E]">
          Property Catalog
        </p>
        <h1 className="mt-1 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
          Browse Listings
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Filter by city, budget, bedrooms, or property type. Every filter updates the URL so you can bookmark or share your search.
        </p>
      </div>

      <FilterBar
        filters={filters}
        onUpdate={updateFilter}
        onReset={resetFilters}
        totalCount={totalCount}
        activeFilterCount={activeFilterCount}
      />

      <div className="mt-8">
        {isLoading ? (
          <div
            className={
              filters.view === 'list'
                ? 'space-y-5'
                : 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'
            }
          >
            {Array.from({ length: 6 }).map((_, index) => (
              <PropertySkeleton key={index} view={filters.view} />
            ))}
          </div>
        ) : paginatedProperties.length === 0 ? (
          <EmptyState onAction={resetFilters} />
        ) : (
          <>
            <div
              className={
                filters.view === 'list'
                  ? 'space-y-5'
                  : 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'
              }
            >
              {paginatedProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  view={filters.view}
                  isFavorite={isFavorite(property.id)}
                  onToggleFavorite={onToggleFavorite}
                />
              ))}
            </div>

            <Pagination
              currentPage={filters.page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
    </div>
  );
}
