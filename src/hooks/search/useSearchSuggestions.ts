import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { searchService } from '../../services/searchService';
import { queryKeys } from '../../utils/queryKeys';
import { useDebouncedValue } from '../common/useDebouncedValue';

const DEBOUNCE_MS = 250;

/** Suggestions for what is being typed, fetched once typing pauses. */
export function useSearchSuggestions(text: string) {
  const debounced = useDebouncedValue(text.trim(), DEBOUNCE_MS);

  const query = useQuery({
    queryKey: queryKeys.suggestions(debounced),
    queryFn: () => searchService.suggestions(debounced),
    enabled: debounced.length > 0,
    placeholderData: keepPreviousData,
  });

  return query.data ?? [];
}
