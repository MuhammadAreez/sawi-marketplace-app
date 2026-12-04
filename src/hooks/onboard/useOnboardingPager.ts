import { useCallback, useRef, useState } from 'react';
import {
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  useWindowDimensions,
} from 'react-native';

export function useOnboardingPager(pageCount: number) {
  const listRef = useRef<FlatList>(null);
  const { width } = useWindowDimensions();
  const [index, setIndex] = useState(0);

  const isLastPage = index === pageCount - 1;

  const handleMomentumEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const page = Math.round(event.nativeEvent.contentOffset.x / width);
      setIndex(Math.min(Math.max(page, 0), pageCount - 1));
    },
    [pageCount, width],
  );

  const goToNext = useCallback(() => {
    if (isLastPage) return;
    const next = index + 1;
    listRef.current?.scrollToIndex({ index: next, animated: true });
    setIndex(next);
  }, [index, isLastPage]);

  return { listRef, width, goToNext, handleMomentumEnd };
}
