import { useMemo, useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PROPERTIES, MAX_PROPERTY_PRICE } from '../data/properties';

const PAGE_SIZE = 6;

export function usePropertyFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);

  const filters = useMemo(() => {
    const rawMax = Number(searchParams.get('maxPrice'));
    const rawPage = Number(searchParams.get('page'));
    return {
      q: searchParams.get('q') || '',
      city: searchParams.get('city') || 'all',
      maxPrice: Number.isFinite(rawMax) && rawMax > 0 ? rawMax : MAX_PROPERTY_PRICE,
      beds: searchParams.get('beds') || 'any',
      type: searchParams.get('type') || 'all',
      sort: searchParams.get('sort') || 'newest',
      view: searchParams.get('view') === 'list' ? 'list' : 'grid',
      page: Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1,
    };
  }, [searchParams]);

  // Brief skeleton transition when filter criteria change
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 220);
    return () => clearTimeout(timer);
  }, [
    filters.q,
    filters.city,
    filters.maxPrice,
    filters.beds,
    filters.type,
    filters.sort,
    filters.page,
  ]);

  const updateFilter = useCallback(
    (patch) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          const resetsPage = Object.keys(patch).some(
            (key) => key !== 'page' && key !== 'view'
          );

          Object.entries(patch).forEach(([key, value]) => {
            const isDefault =
              value === '' ||
              value === 'all' ||
              value === 'any' ||
              (key === 'maxPrice' && Number(value) >= MAX_PROPERTY_PRICE) ||
              (key === 'sort' && value === 'newest') ||
              (key === 'view' && value === 'grid') ||
              (key === 'page' && Number(value) <= 1);

            if (isDefault) {
              next.delete(key);
            } else {
              next.set(key, String(value));
            }
          });

          if (resetsPage && !('page' in patch)) {
            next.delete('page');
          }
          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const resetFilters = useCallback(() => {
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  const filteredProperties = useMemo(() => {
    const query = filters.q.trim().toLowerCase();

    const matched = PROPERTIES.filter((property) => {
      if (query) {
        const haystack = `${property.title} ${property.city} ${property.address} ${property.type}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      if (filters.city !== 'all' && property.city !== filters.city) {
        return false;
      }
      if (property.price > filters.maxPrice) {
        return false;
      }
      if (filters.type !== 'all' && property.type !== filters.type) {
        return false;
      }
      if (filters.beds !== 'any') {
        const minBeds = Number(filters.beds);
        if (property.beds < minBeds) return false;
      }
      return true;
    });

    return [...matched].sort((a, b) => {
      if (filters.sort === 'price-asc') return a.price - b.price;
      if (filters.sort === 'price-desc') return b.price - a.price;
      // newest
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [filters]);

  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / PAGE_SIZE));
  const safePage = Math.min(filters.page, totalPages);

  const paginatedProperties = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredProperties.slice(start, start + PAGE_SIZE);
  }, [filteredProperties, safePage]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.q.trim()) count += 1;
    if (filters.city !== 'all') count += 1;
    if (filters.maxPrice < MAX_PROPERTY_PRICE) count += 1;
    if (filters.beds !== 'any') count += 1;
    if (filters.type !== 'all') count += 1;
    return count;
  }, [filters]);

  return {
    filters: { ...filters, page: safePage },
    updateFilter,
    resetFilters,
    filteredProperties,
    paginatedProperties,
    totalCount: filteredProperties.length,
    totalPages,
    activeFilterCount,
    isLoading,
  };
}
