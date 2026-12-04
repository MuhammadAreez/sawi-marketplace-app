import React from 'react';
import { ActivityIndicator, Image, Pressable, View } from 'react-native';
import {
  LinkIcon,
  MessengerIcon,
  TwitterIcon,
  WhatsappIcon,
} from '../../../assets/icons';
import { useShareListing } from '../../hooks/share/useShareListing';
import { useTheme } from '../../theme';
import { Listing } from '../../types/listing';
import { ShareContact } from '../../types/share';
import { ShareApp } from '../../utils/share';
import { BottomSheet, Text } from '../common';

const APP_TARGETS: {
  app: ShareApp;
  label: string;
  Icon: typeof TwitterIcon;
}[] = [
  { app: 'twitter', label: 'Twitter', Icon: TwitterIcon },
  { app: 'messenger', label: 'Messenger', Icon: MessengerIcon },
  { app: 'whatsapp', label: 'Whatsapp', Icon: WhatsappIcon },
];

type Props = { listing: Listing; onDismiss: () => void };

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View className="gap-2">
      <Text variant="eyebrow" tone="disabled">
        {title}
      </Text>
      {children}
    </View>
  );
}

export function ShareListingSheet({ listing, onDismiss }: Props) {
  const { colors } = useTheme();
  const share = useShareListing(listing);

  const sendTo = (contact: ShareContact) => {
    share.sendTo(contact);
    onDismiss();
  };

  return (
    <BottomSheet onDismiss={onDismiss}>
      <Text variant="h3">Share Listing</Text>
      <View className="gap-6">
        <Section title="Send in SAWI">
          {share.isLoadingContacts ? (
            <View className="h-[90px] items-center justify-center">
              <ActivityIndicator color={colors.TEXT_TERTIARY} />
            </View>
          ) : (
            <View className="flex-row justify-between pb-1 pt-3">
              {share.contacts.map(contact => (
                <Pressable
                  key={contact.id}
                  accessibilityRole="button"
                  accessibilityLabel={`Send to ${contact.name}`}
                  onPress={() => sendTo(contact)}
                  className="w-14 items-center gap-1.5 active:opacity-70"
                >
                  <Image
                    source={contact.avatar}
                    className="h-[52px] w-[52px] rounded-full border border-borderTertiary2"
                  />
                  <Text variant="tag" numberOfLines={1}>
                    {contact.name}
                  </Text>
                </Pressable>
              ))}
            </View>
          )}
        </Section>
        <Section title="Share via">
          <View className="flex-row items-center justify-between">
            <Pressable
              accessibilityRole="button"
              onPress={share.copyLink}
              className="w-[61px] items-center gap-2 active:opacity-70"
            >
              <View className="h-14 w-14 items-center justify-center rounded-full border-[0.826px] border-borderTertiary2 bg-bgTertiary3">
                <LinkIcon width={22} height={22} />
              </View>
              <Text variant="tag">Copy link</Text>
            </Pressable>
            {APP_TARGETS.map(({ app, label, Icon }) => (
              <Pressable
                key={app}
                accessibilityRole="button"
                accessibilityLabel={`Share on ${label}`}
                onPress={() => share.shareTo(app)}
                className="items-center gap-1.5 active:opacity-70"
              >
                <Icon width={60} height={60} />
                <Text variant="tag">{label}</Text>
              </Pressable>
            ))}
          </View>
        </Section>
      </View>
    </BottomSheet>
  );
}

export default ShareListingSheet;
