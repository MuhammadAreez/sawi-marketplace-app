import React, { useCallback } from 'react';
import {
  FlatList,
  Image,
  ImageSourcePropType,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
} from 'react-native';

type Props = {
  photos: ImageSourcePropType[];
  width: number;
  height: number;
  onIndexChange: (index: number) => void;
};

export function PhotoPager({ photos, width, height, onIndexChange }: Props) {
  const handleScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) =>
      onIndexChange(Math.round(event.nativeEvent.contentOffset.x / width)),
    [onIndexChange, width],
  );

  return (
    <FlatList
      data={photos}
      keyExtractor={(_, index) => String(index)}
      horizontal
      pagingEnabled
      bounces={false}
      showsHorizontalScrollIndicator={false}
      onMomentumScrollEnd={handleScrollEnd}
      getItemLayout={(_, index) => ({
        length: width,
        offset: width * index,
        index,
      })}
      style={StyleSheet.absoluteFill}
      renderItem={({ item }) => (
        <Image source={item} resizeMode="cover" style={{ width, height }} />
      )}
    />
  );
}

export default PhotoPager;
