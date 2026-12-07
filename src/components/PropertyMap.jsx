import { ExternalLink, MapPin } from 'lucide-react';

export function PropertyMap({ coordinates, address, title }) {
  const { lat, lng } = coordinates;
  const delta = 0.015;
  const bbox = `${lng - delta}%2C${lat - delta}%2C${lng + delta}%2C${lat + delta}`;
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;
  const externalUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=15/${lat}/${lng}`;

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <MapPin className="h-4 w-4 text-[#0F766E]" />
          <span>Location &amp; Neighborhood</span>
        </div>
        <a
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline"
        >
          Open Map <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="aspect-[16/9] w-full bg-slate-100">
        <iframe
          title={`Map showing ${title}`}
          src={mapUrl}
          className="h-full w-full border-0"
          loading="lazy"
        />
      </div>

      <div className="px-5 py-3 text-xs text-slate-500 bg-slate-50/70">
        {address} ({lat.toFixed(4)}, {lng.toFixed(4)})
      </div>
    </div>
  );
}
