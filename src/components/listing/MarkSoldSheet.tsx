import React, { useState } from 'react';
import { ActivityIndicator, Image, View } from 'react-native';
import { CloseIcon, WarningIcon } from '../../../assets/icons';
import { useMarkSold } from '../../hooks/listing/useMarkSold';
import { useTheme } from '../../theme';
import { ListingContact } from '../../types/chat';
import { Listing } from '../../types/listing';
import { formatLastMessage } from '../../utils/format';
import {
  BottomSheet,
  Button,
  Radio,
  RetryMessage,
  SheetRow,
  Text,
} from '../common';

/** Picked when the buyer never chatted on SAWI; no review is requested. */
const OUTSIDE = 'outside';

type Props = {
  listing: Listing;
  onDismiss: () => void;
  /** `buyer` is null when it sold outside SAWI. */
  onSold: (buyer: ListingContact | null) => void;
};

function BuyerOption({
  isChecked,
  isLast,
  avatar,
  title,
  subtitle,
  onPress,
}: {
  isChecked: boolean;
  isLast: boolean;
  avatar: React.ReactNode;
  title: string;
  subtitle: string;
  onPress: () => void;
}) {
  return (
    <SheetRow
      accessibilityRole="radio"
      accessibilityState={{ checked: isChecked }}
      accessibilityLabel={`${title}, ${subtitle}`}
      isLast={isLast}
      onPress={onPress}
    >
      <View className="flex-1 flex-row items-center gap-2">
        {avatar}
        <View className="flex-1 gap-0.5">
          <Text variant="body1" numberOfLines={1}>
            {title}
          </Text>
          <Text variant="inputData" tone="disabled" numberOfLines={1}>
            {subtitle}
          </Text>
        </View>
      </View>
      <Radio checked={isChecked} tone="accent" />
    </SheetRow>
  );
}

/** Mark a listing sold and say who bought it, so they can be asked for a review. */
export function MarkSoldSheet({ listing, onDismiss, onSold }: Props) {
  const { colors } = useTheme();
  const {
    contacts,
    isLoadingContacts,
    hasContactsError,
    retryContacts,
    markSold,
    isMarking,
  } = useMarkSold(listing.id);
  const [selected, setSelected] = useState<string | null>(null);
  const [isMissingChoice, setIsMissingChoice] = useState(false);
  const asksForBuyer = isLoadingContacts || contacts.length > 0;

  const pick = (id: string) => {
    setSelected(id);
    setIsMissingChoice(false);
  };

  const submit = () => {
    if (!selected) {
      setIsMissingChoice(true);
      return;
    }
    const buyer =
      contacts.find(contact => contact.user.id === selected) ?? null;
    markSold(buyer?.user.id ?? null, () => onSold(buyer));
  };

  const renderOptions = () => {
    if (isLoadingContacts) {
      return (
        <View className="items-center py-6">
          <ActivityIndicator color={colors.TEXT_TERTIARY} />
        </View>
      );
    }
    if (hasContactsError) {
      return (
        <RetryMessage
          message="We couldn't load who messaged you."
          onRetry={retryContacts}
        />
      );
    }
    return (
      <View accessibilityRole="radiogroup">
        {contacts.map(contact => (
          <BuyerOption
            key={contact.user.id}
            isChecked={selected === contact.user.id}
            isLast={false}
            avatar={
              <Image
                source={contact.user.avatar}
                className="h-[42px] w-[42px] rounded-full border-[1.5px] border-borderTertiary2"
              />
            }
            title={contact.user.name}
            subtitle={formatLastMessage(contact.lastMessageAt)}
            onPress={() => pick(contact.user.id)}
          />
        ))}
        <BuyerOption
          isChecked={selected === OUTSIDE}
          isLast
          avatar={
            <View className="h-[42px] w-[42px] items-center justify-center rounded-full border border-borderChip">
              <CloseIcon width={16} height={16} />
            </View>
          }
          title="Sold outside Sawi"
          subtitle="No review request will be sent"
          onPress={() => pick(OUTSIDE)}
        />
      </View>
    );
  };

  return (
    <BottomSheet onDismiss={onDismiss} isDimmed>
      <View className="gap-2">
        <Text variant="h3">
          {asksForBuyer ? 'Who Did You Sell To?' : 'Mark As Sold?'}
        </Text>
        <Text variant="body2">
          {asksForBuyer
            ? "Only people who chatted with you about this item. They'll be asked to rate the deal."
            : "No one has messaged you about this item, so we can't request a review. You can still mark it as sold."}
        </Text>
      </View>
      {isMissingChoice ? (
        <View accessibilityRole="alert" className="flex-row items-center gap-2">
          <WarningIcon width={24} height={24} />
          <Text variant="body2" tone="errorSoft">
            Choose who bought it to continue
          </Text>
        </View>
      ) : null}
      {renderOptions()}
      <View className="flex-row gap-3 border-t border-borderTertiary2 pt-3.5">
        <View className="flex-1">
          <Button variant="outline" label="Cancel" onPress={onDismiss} />
        </View>
        <View className="flex-1">
          <Button
            label="Mark As Sold"
            isLoading={isMarking}
            disabled={isLoadingContacts || hasContactsError}
            onPress={submit}
          />
        </View>
      </View>
    </BottomSheet>
  );
}

export default MarkSoldSheet;
