import { useNavigate } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import { PropertyCard } from '../components/PropertyCard';
import { EmptyState } from '../components/EmptyState';

export function SavedPage({
  favoriteIds,
  isFavorite,
  onToggleFavorite,
  onClearFavorites,
}) {
  const navigate = useNavigate();
  const savedProperties = PROPERTIES.filter((p) => favoriteIds.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0F766E]">
            Your Shortlist
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
            Saved Properties
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Properties you bookmark are stored locally in your browser so you can compare them anytime.
          </p>
        </div>

        {savedProperties.length > 0 && (
          <button
            type="button"
            onClick={onClearFavorites}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
          >
            <Trash2 className="h-4 w-4" />
            Clear All ({savedProperties.length})
          </button>
        )}
      </div>

      {savedProperties.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="No saved properties yet"
          description="Tap the heart icon on any listing to save it here for quick comparison."
          actionLabel="Explore Listings"
          onAction={() => navigate('/listings')}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {savedProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              isFavorite={isFavorite(property.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
