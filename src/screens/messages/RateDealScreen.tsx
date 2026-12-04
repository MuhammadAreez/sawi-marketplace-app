import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ShieldCheckIcon } from '../../../assets/icons';
import { AuthBackground } from '../../components/auth';
import { ChatListingCard } from '../../components/chat';
import {
  Button,
  NoticeBox,
  RetryMessage,
  ScreenHeader,
  StarBadge,
  StarInput,
  Text,
  TextArea,
} from '../../components/common';
import { useChat } from '../../hooks/chat/useChat';
import { useSubmitReview } from '../../hooks/chat/useChatActions';
import { RootStackParamList } from '../../routes/types';
import { useTheme } from '../../theme';
import { Chat } from '../../types/chat';
import { firstName } from '../../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'RateDeal'>;

const HEADER_TOP_GAP = 4;
const BOTTOM_GAP = 20;
const COMMENT_MAX_LENGTH = 200;
/** The thanks message sits this far above the centre, as drawn. */
const THANKS_LIFT = 170;

function Footer({ children }: { children: React.ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <View
      className="px-5 pt-5"
      style={{ paddingBottom: Math.max(insets.bottom, BOTTOM_GAP) }}
    >
      {children}
    </View>
  );
}

function Thanks({
  sellerName,
  onDone,
}: {
  sellerName: string;
  onDone: () => void;
}) {
  return (
    <>
      <View
        className="flex-1 items-center justify-center gap-2"
        style={{ paddingBottom: THANKS_LIFT }}
      >
        <StarBadge />
        <Text variant="h2" accessibilityRole="header">
          Thanks For Your Review
        </Text>
        <Text variant="body2" className="w-[338px] text-center">
          {`Your review is now on ${sellerName}'s profile and helps other buyers in Dubai.`}
        </Text>
      </View>
      <Footer>
        <Button label="Done" onPress={onDone} />
      </Footer>
    </>
  );
}

function RateDealForm({ chat, onDone }: { chat: Chat; onDone: () => void }) {
  const { colors } = useTheme();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { submit, isSubmitting } = useSubmitReview(chat);
  const sellerName = firstName(chat.other.name);

  if (isSubmitted) return <Thanks sellerName={sellerName} onDone={onDone} />;

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        contentContainerStyle={styles.content}
      >
        <ChatListingCard listing={chat.listing} />
        <View className="gap-2.5 pt-[17.33px]">
          <Text variant="h3">How Was Your Deal?</Text>
          <StarInput value={rating} onChange={setRating} />
        </View>
        <View className="pt-5">
          <TextArea
            label="Add a comment (optional)"
            placeholder="Exactly as described, super friendly and we met right on time. Would buy from again."
            value={comment}
            onChangeText={setComment}
            maxLength={COMMENT_MAX_LENGTH}
          />
        </View>
        <View className="pt-6">
          <NoticeBox
            isEmphasized
            icon={
              <ShieldCheckIcon
                width={16}
                height={16}
                color={colors.TEXT_TERTIARY}
              />
            }
            message={`Verified purchase. Your review is public & shows on ${sellerName}'s profile.`}
          />
        </View>
      </ScrollView>
      <Footer>
        <Button
          label="Submit Review"
          disabled={rating === 0}
          isLoading={isSubmitting}
          onPress={() =>
            submit({ rating, comment: comment.trim() }, () =>
              setIsSubmitted(true),
            )
          }
        />
      </Footer>
    </KeyboardAvoidingView>
  );
}

/** The buyer rates a deal the seller marked as sold to them. */
export function RateDealScreen({ navigation, route }: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { chat, isLoading, retry } = useChat(route.params.chatId);

  const renderBody = () => {
    if (chat) return <RateDealForm chat={chat} onDone={navigation.goBack} />;
    return (
      <View className="flex-1 justify-center">
        {isLoading ? (
          <ActivityIndicator color={colors.TEXT_TERTIARY} />
        ) : (
          <RetryMessage message="We couldn't load this deal." onRetry={retry} />
        )}
      </View>
    );
  };

  return (
    <AuthBackground>
      <View
        className="pb-3"
        style={{ paddingTop: insets.top + HEADER_TOP_GAP }}
      >
        <ScreenHeader
          title="Rate Your Deal"
          onBack={navigation.goBack}
          isWide
        />
      </View>
      {renderBody()}
    </AuthBackground>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { paddingHorizontal: 16, paddingTop: 6 },
});

export default RateDealScreen;
