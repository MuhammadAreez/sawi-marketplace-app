import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, {
  SharedValue,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { ListingMedia } from '../../types/listing';
import { PhotoTile } from './MediaTile';
import { GRID_COLUMNS, GRID_GAP_X, GRID_GAP_Y, TileSize } from './useTileSize';

const LONG_PRESS_MS = 220;
const LIFTED_SCALE = 1.06;
const SETTLE = { duration: 180 };

type Point = { x: number; y: number };

const slotOffset = (index: number, size: TileSize): Point => {
  'worklet';
  return {
    x: (index % GRID_COLUMNS) * (size.width + GRID_GAP_X),
    y: Math.floor(index / GRID_COLUMNS) * (size.height + GRID_GAP_Y),
  };
};

const clamp = (value: number, min: number, max: number) => {
  'worklet';
  return Math.min(Math.max(value, min), max);
};

type TileProps = {
  photo: ListingMedia;
  index: number;
  order: SharedValue<string[]>;
  size: TileSize;
  onRemove: (id: string) => void;
  onDrop: (ids: string[]) => void;
};

function SortableTile({
  photo,
  index,
  order,
  size,
  onRemove,
  onDrop,
}: TileProps) {
  const position = useSharedValue<Point>(slotOffset(index, size));
  const origin = useSharedValue<Point>({ x: 0, y: 0 });
  const isLifted = useSharedValue(false);
  const hasMoved = useSharedValue(false);

  useAnimatedReaction(
    () => order.value.indexOf(photo.id),
    slot => {
      if (slot !== -1 && !isLifted.value) {
        position.value = withTiming(slotOffset(slot, size), SETTLE);
      }
    },
  );

  const pan = usePanGesture({
    activateAfterLongPress: LONG_PRESS_MS,
    onActivate: () => {
      'worklet';
      isLifted.value = true;
      hasMoved.value = false;
      origin.value = position.value;
    },
    onUpdate: event => {
      'worklet';
      const next = {
        x: origin.value.x + event.translationX,
        y: origin.value.y + event.translationY,
      };
      position.value = next;
      const lastIndex = order.value.length - 1;
      const column = clamp(
        Math.round(next.x / (size.width + GRID_GAP_X)),
        0,
        GRID_COLUMNS - 1,
      );
      const row = Math.max(Math.round(next.y / (size.height + GRID_GAP_Y)), 0);
      const target = clamp(row * GRID_COLUMNS + column, 0, lastIndex);
      const current = order.value.indexOf(photo.id);
      if (target !== current) {
        const ids = order.value.slice();
        ids.splice(current, 1);
        ids.splice(target, 0, photo.id);
        order.value = ids;
        hasMoved.value = true;
      }
    },
    onDeactivate: () => {
      'worklet';
      isLifted.value = false;
      position.value = withTiming(
        slotOffset(order.value.indexOf(photo.id), size),
        SETTLE,
      );
      if (hasMoved.value) scheduleOnRN(onDrop, order.value);
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    zIndex: isLifted.value ? 1 : 0,
    transform: [
      { translateX: position.value.x },
      { translateY: position.value.y },
      { scale: withTiming(isLifted.value ? LIFTED_SCALE : 1, SETTLE) },
    ],
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View
        style={[
          styles.tile,
          { width: size.width, height: size.height },
          animatedStyle,
        ]}
      >
        <PhotoTile
          source={photo.source}
          isCover={index === 0}
          onRemove={() => onRemove(photo.id)}
        />
      </Animated.View>
    </GestureDetector>
  );
}

type Props = {
  photos: ListingMedia[];
  size: TileSize;
  /** Tiles placed after the photos, such as the video and "Add" tiles. */
  trailing: { key: string; tile: React.ReactNode }[];
  onReorder: (ids: string[]) => void;
  onRemove: (id: string) => void;
};

/** Four-column photo grid; long-press a photo and drag to reorder. */
export function SortablePhotoGrid({
  photos,
  size,
  trailing,
  onReorder,
  onRemove,
}: Props) {
  const order = useSharedValue(photos.map(photo => photo.id));

  useEffect(() => {
    order.value = photos.map(photo => photo.id);
  }, [order, photos]);

  const slots = photos.length + trailing.length;
  const rows = Math.ceil(slots / GRID_COLUMNS);
  const height = rows * size.height + Math.max(rows - 1, 0) * GRID_GAP_Y;

  return (
    <View style={{ height }}>
      {photos.map((photo, index) => (
        <SortableTile
          key={photo.id}
          photo={photo}
          index={index}
          order={order}
          size={size}
          onRemove={onRemove}
          onDrop={onReorder}
        />
      ))}
      {trailing.map(({ key, tile }, index) => {
        const offset = slotOffset(photos.length + index, size);
        return (
          <View
            key={key}
            style={[
              styles.tile,
              {
                width: size.width,
                height: size.height,
                transform: [{ translateX: offset.x }, { translateY: offset.y }],
              },
            ]}
          >
            {tile}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tile: { position: 'absolute', top: 0, left: 0 },
});

export default SortablePhotoGrid;
