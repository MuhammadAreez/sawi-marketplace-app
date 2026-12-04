import React from 'react';
import { View } from 'react-native';
import { StarIcon } from '../../../assets/icons';
import { UserProfile } from '../../types/profile';
import {
  formatMemberSince,
  formatPercent,
  formatResponseTime,
} from '../../utils/format';
import { Button, Text } from '../common';
import { ProfileAvatar } from './ProfileAvatar';

type Props = {
  profile: UserProfile;
  isOwn: boolean;
  actionLabel: string;
  onAction: () => void;
  /** Own profile only: tapping the avatar changes the photo. */
  onChangePhoto?: () => void;
  isChangingPhoto?: boolean;
};

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View className="items-center gap-1">
      <Text variant="h3">{value}</Text>
      <Text variant="inputData" tone="disabled">
        {label}
      </Text>
    </View>
  );
}

function Divider() {
  return <View className="w-px self-stretch bg-borderTertiary" />;
}

/** Avatar, name, rating, action button and the seller stats card. */
export function ProfileHeader({
  profile,
  isOwn,
  actionLabel,
  onAction,
  onChangePhoto,
  isChangingPhoto = false,
}: Props) {
  return (
    <View>
      <View className="items-center gap-3 p-3">
        <ProfileAvatar
          source={profile.avatar}
          variant={isOwn ? 'own' : 'other'}
          isVerified={profile.isVerified}
          onPress={isOwn ? onChangePhoto : undefined}
          isBusy={isChangingPhoto}
        />
        <View className="items-center gap-1">
          <Text variant="h2" className="text-center">
            {profile.name}
          </Text>
          {profile.reviewCount > 0 ? (
            <View className="flex-row items-center gap-1.5">
              <StarIcon width={16} height={16} />
              <Text variant="ratingValue">{profile.rating.toFixed(1)}</Text>
              <Text variant="inputTag">
                {`(${profile.reviewCount} reviews)`}
              </Text>
            </View>
          ) : null}
          <Text variant="body2" tone="disabled" className="text-center">
            {`${profile.areaName} · ${formatMemberSince(profile.memberSince)}`}
          </Text>
        </View>
        <Button label={actionLabel} onPress={onAction} />
      </View>
      <View className="px-4 pb-[18px]">
        <View className="flex-row justify-between rounded-lg border border-borderTertiary bg-bgTertiary4 px-6 py-3">
          <Stat value={String(profile.listingCount)} label="Listings" />
          <Divider />
          <Stat
            value={formatPercent(profile.responseRate)}
            label="Response Rate"
          />
          <Divider />
          <Stat
            value={formatResponseTime(profile.responseMinutes)}
            label="Response Time"
          />
        </View>
      </View>
    </View>
  );
}

export default ProfileHeader;
