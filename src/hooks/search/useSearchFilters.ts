import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { DEFAULT_FILTERS } from '../../content/search';
import { searchService } from '../../services/searchService';
import { SearchCriteria, SearchFilters } from '../../types/search';
import { queryKeys } from '../../utils/queryKeys';
import {
  FilterKey,
  filterChips,
  withoutFilter,
} from '../../utils/searchFilters';
import { useDebouncedValue } from '../common/useDebouncedValue';

const COUNT_DEBOUNCE_MS = 300;

/** Applied filters plus the chips that show and remove them. */
export function useSearchFilters() {
  const [filters, setFilters] = useState<SearchFilters>(DEFAULT_FILTERS);
  const chips = useMemo(() => filterChips(filters), [filters]);

  return {
    filters,
    chips,
    apply: setFilters,
    remove: (key: FilterKey) =>
      setFilters(current => withoutFilter(current, key)),
    clear: () => setFilters(DEFAULT_FILTERS),
  };
}

/** Live result count for the filters being edited in the sheet. */
export function useFilterPreviewCount(
  criteria: SearchCriteria,
  enabled: boolean,
) {
  const debounced = useDebouncedValue(criteria, COUNT_DEBOUNCE_MS);

  const query = useQuery({
    queryKey: queryKeys.searchCount(debounced),
    queryFn: () => searchService.count(debounced),
    enabled,
    placeholderData: keepPreviousData,
  });

  return {
    count: query.data,
    isCounting:
      query.isFetching ||
      JSON.stringify(debounced) !== JSON.stringify(criteria),
  };
}
