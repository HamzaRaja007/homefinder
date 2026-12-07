export function PropertySkeleton({ view = 'grid' }) {
  const isList = view === 'list';

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-slate-200 bg-white ${
        isList ? 'flex flex-col sm:flex-row' : 'flex flex-col'
      }`}
      aria-hidden="true"
    >
      <div
        className={`animate-pulse bg-slate-200 ${
          isList ? 'h-52 sm:h-auto sm:w-72 shrink-0' : 'aspect-[16/10] w-full'
        }`}
      />
      <div className="flex-1 p-5 space-y-3">
        <div className="flex justify-between">
          <div className="h-6 w-28 animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-16 animate-pulse rounded bg-slate-200" />
        </div>
        <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200" />
        <div className="pt-4 border-t border-slate-100 flex gap-4">
          <div className="h-4 w-16 animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-16 animate-pulse rounded bg-slate-200" />
          <div className="h-4 w-20 animate-pulse rounded bg-slate-200" />
        </div>
      </div>
    </div>
  );
}
