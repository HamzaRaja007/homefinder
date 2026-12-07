import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Calendar,
  Car,
  Check,
  Heart,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Star,
} from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import { formatArea, formatPrice, formatTypeLabel } from '../utils/formatters';
import { ImageGallery } from '../components/ImageGallery';
import { PropertyMap } from '../components/PropertyMap';
import { MortgageCalculator } from '../components/MortgageCalculator';
import { EnquiryForm } from '../components/EnquiryForm';
import { EmptyState } from '../components/EmptyState';

export function PropertyDetailPage({ isFavorite, onToggleFavorite }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const property = PROPERTIES.find((p) => p.id === id);

  if (!property) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <EmptyState
          title="Property not found"
          description="This listing may have been removed or the URL is incorrect."
          actionLabel="Back to Listings"
          onAction={() => navigate('/listings')}
        />
      </div>
    );
  }

  const saved = isFavorite(property.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/listings"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#0F766E] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Listings
        </Link>

        <button
          type="button"
          onClick={() => onToggleFavorite(property.id)}
          aria-pressed={saved}
          className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
            saved
              ? 'border-rose-200 bg-rose-50 text-rose-600'
              : 'border-slate-200 bg-white text-slate-700 hover:border-[#0F766E] hover:text-[#0F766E]'
          }`}
        >
          <Heart className={`h-4 w-4 ${saved ? 'fill-rose-500 text-rose-500' : ''}`} />
          {saved ? 'Saved to Favorites' : 'Save Property'}
        </button>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column */}
        <div className="space-y-8 lg:col-span-8">
          <ImageGallery images={property.images} title={property.title} />

          {/* Header Summary */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#0F766E] border border-[#99F6E4]">
                    {formatTypeLabel(property.type)}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    Listed {property.createdAt}
                  </span>
                </div>
                <h1 className="mt-2.5 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                  {property.title}
                </h1>
                <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-500">
                  <MapPin className="h-4 w-4 shrink-0 text-[#0F766E]" />
                  {property.address}, {property.city}
                </p>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Asking Price
                </p>
                <p className="font-display text-3xl font-bold text-[#0F766E]">
                  {formatPrice(property.price)}
                </p>
              </div>
            </div>

            {/* Specs Grid */}
            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-4">
              {property.type !== 'plot' && (
                <>
                  <div className="rounded-xl bg-slate-50 p-3.5">
                    <span className="flex items-center gap-1.5 text-xs text-slate-500">
                      <BedDouble className="h-4 w-4 text-[#0F766E]" /> Bedrooms
                    </span>
                    <p className="mt-1 text-lg font-bold text-slate-900">
                      {property.beds}
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3.5">
                    <span className="flex items-center gap-1.5 text-xs text-slate-500">
                      <Bath className="h-4 w-4 text-[#0F766E]" /> Bathrooms
                    </span>
                    <p className="mt-1 text-lg font-bold text-slate-900">
                      {property.baths}
                    </p>
                  </div>
                </>
              )}

              <div className="rounded-xl bg-slate-50 p-3.5">
                <span className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Maximize2 className="h-4 w-4 text-[#0F766E]" /> Area
                </span>
                <p className="mt-1 text-lg font-bold text-slate-900">
                  {formatArea(property.area)}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-3.5">
                <span className="flex items-center gap-1.5 text-xs text-slate-500">
                  {property.yearBuilt ? (
                    <>
                      <Calendar className="h-4 w-4 text-[#0F766E]" /> Year Built
                    </>
                  ) : (
                    <>
                      <Car className="h-4 w-4 text-[#0F766E]" /> Lot Status
                    </>
                  )}
                </span>
                <p className="mt-1 text-lg font-bold text-slate-900">
                  {property.yearBuilt || property.parking}
                </p>
              </div>
            </div>
          </div>

          {/* Description & Highlights */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-display text-xl font-semibold text-slate-900">
              About This Property
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {property.description}
            </p>

            <h3 className="mt-6 text-xs font-semibold uppercase tracking-widest text-slate-400">
              Key Highlights
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {property.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2 text-sm text-slate-700"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F0FDFA] text-[#0F766E]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Map */}
          <PropertyMap
            coordinates={property.coordinates}
            address={`${property.address}, ${property.city}`}
            title={property.title}
          />
        </div>

        {/* Right Column Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          {/* Agent Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <img
                src={property.agent.avatar}
                alt={property.agent.name}
                className="h-14 w-14 rounded-full object-cover ring-2 ring-[#0F766E]/20"
              />
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  {property.agent.name}
                </h3>
                <p className="text-xs text-slate-500">{property.agent.role}</p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {property.agent.rating} ({property.agent.deals} closings)
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#0F766E]" />
                {property.agent.phone}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#0F766E]" />
                {property.agent.email}
              </p>
            </div>
          </div>

          <EnquiryForm
            propertyTitle={property.title}
            agentName={property.agent.name}
            compact
          />

          <MortgageCalculator price={property.price} />
        </aside>
      </div>
    </div>
  );
}
