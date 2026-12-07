import { SearchX } from 'lucide-react';

export function EmptyState({
  title = 'No properties found',
  description = 'Try adjusting your filters or clearing your search criteria to see more listings.',
  actionLabel = 'Reset all filters',
  onAction,
  icon: Icon = SearchX,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0FDFA] text-[#0F766E]">
        <Icon className="h-7 w-7" />
      </div>
      <h3 className="mt-4 font-display text-xl font-semibold text-slate-900">
        {title}
      </h3>
      <p className="mt-2 max-w-md text-sm text-slate-500">{description}</p>
      {onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 rounded-xl bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#115E59] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
