import React from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import {
  AddIcon,
  CloseThinIcon,
  DragHandleIcon,
  VideoIcon,
} from '../../../assets/icons';
import { formatCountdown } from '../../utils/format';
import { Text } from '../common';

const OVERLAY_BUTTON = 'h-5 w-5 items-center justify-center bg-black/40';

function RemoveButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={12}
      onPress={onPress}
      className={`absolute right-[3.75px] top-1 rounded-[10px] ${OVERLAY_BUTTON}`}
    >
      <CloseThinIcon width={12} height={12} />
    </Pressable>
  );
}

type PhotoTileProps = {
  source: ImageSourcePropType;
  isCover: boolean;
  onRemove: () => void;
};

export function PhotoTile({ source, isCover, onRemove }: PhotoTileProps) {
  return (
    <View
      accessible
      accessibilityLabel={isCover ? 'Cover photo' : 'Photo'}
      accessibilityHint="Long press and drag to reorder"
      className="flex-1 overflow-hidden rounded-lg border border-borderChip bg-bgTertiary"
    >
      <Image source={source} resizeMode="cover" style={styles.fill} />
      <RemoveButton label="Remove photo" onPress={onRemove} />
      <View
        className={`absolute bottom-1 left-1 rounded-[7px] ${OVERLAY_BUTTON}`}
      >
        <DragHandleIcon width={14} height={14} />
      </View>
      {isCover ? (
        <View className="absolute bottom-[5px] right-[4.7px] rounded-xl bg-bgTertiary2 px-1.5 py-0.5">
          <Text variant="badge" tone="contrast">
            Cover
          </Text>
        </View>
      ) : null}
    </View>
  );
}

type VideoTileProps = { durationSeconds: number; onRemove: () => void };

export function VideoTile({ durationSeconds, onRemove }: VideoTileProps) {
  return (
    <View className="flex-1 items-center justify-center gap-1.5 rounded-lg border border-borderChip bg-surfaceChip">
      <VideoIcon width={20} height={20} />
      <Text variant="tileLabel">{formatCountdown(durationSeconds)}</Text>
      <RemoveButton label="Remove video" onPress={onRemove} />
    </View>
  );
}

type AddTileProps = {
  kind: 'photo' | 'video';
  isDisabled: boolean;
  onPress: () => void;
};

export function AddMediaTile({ kind, isDisabled, onPress }: AddTileProps) {
  const Icon = kind === 'photo' ? AddIcon : VideoIcon;
  const label = kind === 'photo' ? 'Add' : 'Add video';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={kind === 'photo' ? 'Add photos' : 'Add video'}
      accessibilityState={{ disabled: isDisabled }}
      disabled={isDisabled}
      onPress={onPress}
      className="flex-1 items-center justify-center gap-1.5 rounded-lg border border-dashed border-borderPrimary active:opacity-70"
    >
      <Icon width={20} height={20} />
      <Text variant="tileLabel">{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fill: { position: 'absolute', width: '100%', height: '100%' },
});
