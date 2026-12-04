import React from 'react';
import { View } from 'react-native';
import { CheckCircleIcon, NotificationIcon } from '../../../assets/icons';
import { useTheme } from '../../theme';
import { Chat } from '../../types/chat';
import { firstName } from '../../utils/format';
import { AlertNotice, NoticeBox } from '../common';
import { ReviewPromptCard } from './ReviewPromptCard';

type Props = {
  chat: Chat;
  onDismissReview: () => void;
  onRate: () => void;
  onDidNotBuy: () => void;
};

/** What happened to the deal, shown under the last message. */
export function DealStatus({
  chat,
  onDismissReview,
  onRate,
  onDidNotBuy,
}: Props) {
  const { colors } = useTheme();
  const name = firstName(chat.other.name);

  switch (chat.deal) {
    case 'soldToMe':
      return (
        <View className="gap-4">
          <NoticeBox
            isEmphasized
            icon={<CheckCircleIcon width={16} height={16} />}
            message={`${name} marked this item as sold to you.`}
          />
          {chat.canReview ? (
            <ReviewPromptCard
              listing={chat.listing}
              sellerFirstName={name}
              onNotNow={onDismissReview}
              onRate={onRate}
              onDidNotBuy={onDidNotBuy}
            />
          ) : null}
        </View>
      );
    case 'soldToThem':
      return (
        <NoticeBox
          isEmphasized
          icon={
            <NotificationIcon
              width={14}
              height={14}
              color={colors.TEXT_TERTIARY}
            />
          }
          message={`You marked this as sold to ${name}. We've asked them to rate the deal.`}
        />
      );
    case 'soldElsewhere':
      return <AlertNotice message="This listing has been marked as sold." />;
    case 'disputed':
      return (
        <AlertNotice
          message={`${name} said they didn't buy this item. No review was posted and the listing is active again.`}
        />
      );
    default:
      return null;
  }
}

export default DealStatus;
