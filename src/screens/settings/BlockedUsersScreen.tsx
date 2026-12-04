import React from 'react';
import { ActivityIndicator, Image, View } from 'react-native';
import { BanLargeIcon } from '../../../assets/icons';
import {
  Button,
  IllustrationBadge,
  RetryMessage,
  Text,
} from '../../components/common';
import { SettingsLayout } from '../../components/settings';
import { useUnblockUser } from '../../hooks/profile/useProfileActions';
import { useBlockedUsers } from '../../hooks/settings/useBlockedUsers';
import { ProfileStackScreenProps } from '../../routes/types';
import { useTheme } from '../../theme';
import { BlockedUser } from '../../types/profile';
import { formatRelativeDate } from '../../utils/format';

type Props = ProfileStackScreenProps<'BlockedUsers'>;

function BlockedUserRow({ user }: { user: BlockedUser }) {
  const { unblock, isUnblocking } = useUnblockUser(user.id);
  return (
    <View className="flex-row items-center gap-3 border-b border-borderChip py-3">
      <Image source={user.avatar} className="h-[50px] w-[50px] rounded-full" />
      <View className="flex-1 gap-px">
        <Text variant="h3" numberOfLines={1}>
          {user.name}
        </Text>
        <Text variant="body2">
          {`Blocked ${formatRelativeDate(user.blockedAt).toLowerCase()}`}
        </Text>
      </View>
      <Button
        variant="outline"
        label="Unblock"
        isFullWidth={false}
        isLoading={isUnblocking}
        onPress={unblock}
        className="w-[113px] px-0"
      />
    </View>
  );
}

function NoBlockedUsers() {
  return (
    <View className="flex-1 items-center justify-center gap-[13.5px] pb-10">
      <IllustrationBadge
        size={64}
        dotSize={46.29}
        dotOffset={{ left: 0, top: 12.37 }}
        icon={<BanLargeIcon width={60} height={60} />}
      />
      <View className="w-[253px] items-center gap-0.5">
        <Text variant="h2" className="text-center">
          No Blocked Users
        </Text>
        <Text variant="body2" className="text-center">
          People you block will show up here so you can unblock them anytime.
        </Text>
      </View>
    </View>
  );
}

export function BlockedUsersScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const { users, isLoading, isError, retry } = useBlockedUsers();

  const renderBody = () => {
    if (isLoading) {
      return (
        <View className="flex-1 justify-center">
          <ActivityIndicator color={colors.TEXT_TERTIARY} />
        </View>
      );
    }
    if (isError) {
      return (
        <View className="flex-1 justify-center">
          <RetryMessage
            message="We couldn't load blocked users."
            onRetry={retry}
          />
        </View>
      );
    }
    if (users.length === 0) return <NoBlockedUsers />;
    return (
      <View>
        {users.map(user => (
          <BlockedUserRow key={user.id} user={user} />
        ))}
        <Text variant="body2" tone="disabled" className="pt-[13px]">
          Blocked users can't message you or see your listings.
        </Text>
      </View>
    );
  };

  return (
    <SettingsLayout title="Blocked Users" onBack={navigation.goBack}>
      {renderBody()}
    </SettingsLayout>
  );
}

export default BlockedUsersScreen;
