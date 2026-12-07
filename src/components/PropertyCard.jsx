import { Link } from 'react-router-dom';
import { Bath, BedDouble, Heart, MapPin, Maximize2 } from 'lucide-react';
import { formatArea, formatPrice, formatTypeLabel } from '../utils/formatters';

export function PropertyCard({
  property,
  isFavorite,
  onToggleFavorite,
  view = 'grid',
}) {
  const isList = view === 'list';

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
        isList ? 'flex flex-col sm:flex-row' : 'flex flex-col'
      }`}
    >
      <div
        className={`relative overflow-hidden bg-slate-100 ${
          isList ? 'h-56 sm:h-auto sm:w-72 shrink-0' : 'aspect-[16/10] w-full'
        }`}
      >
        <Link to={`/property/${property.id}`} className="block h-full w-full">
          <img
            src={property.images[0]}
            alt={property.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        <div className="absolute left-3 top-3 flex items-center gap-2">
          <span className="rounded-full bg-slate-900/75 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
            {formatTypeLabel(property.type)}
          </span>
          {property.featured && (
            <span className="rounded-full bg-[#0F766E]/90 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-sm">
              Featured
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onToggleFavorite(property.id)}
          aria-label={
            isFavorite
              ? `Remove ${property.title} from saved properties`
              : `Save ${property.title} to favorites`
          }
          aria-pressed={isFavorite}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm backdrop-blur-sm transition-colors duration-200 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              isFavorite ? 'fill-rose-500 text-rose-500' : 'text-slate-600'
            }`}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <p className="text-xl font-bold text-[#0F766E]">
              {formatPrice(property.price)}
            </p>
            <span className="text-xs font-medium text-slate-400">
              {property.city}
            </span>
          </div>

          <Link
            to={`/property/${property.id}`}
            className="mt-1.5 block font-display text-lg font-semibold text-slate-900 transition-colors group-hover:text-[#0F766E]"
          >
            {property.title}
          </Link>

          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span className="truncate">{property.address}</span>
          </p>

          {isList && (
            <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">
              {property.description}
            </p>
          )}
        </div>

        <div className="mt-4 border-t border-slate-100 pt-3.5 flex items-center justify-between gap-2 text-xs font-medium text-slate-600">
          <div className="flex items-center gap-4">
            {property.type !== 'plot' ? (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <BedDouble className="h-4 w-4 text-slate-400" />
                  {property.beds} {property.beds === 1 ? 'Bed' : 'Beds'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Bath className="h-4 w-4 text-slate-400" />
                  {property.baths} {property.baths === 1 ? 'Bath' : 'Baths'}
                </span>
              </>
            ) : (
              <span className="text-[#0369A1] font-semibold">Buildable Land</span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Maximize2 className="h-3.5 w-3.5 text-slate-400" />
              {formatArea(property.area)}
            </span>
          </div>

          <Link
            to={`/property/${property.id}`}
            className="text-xs font-semibold text-[#0F766E] hover:underline shrink-0"
          >
            Details &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
