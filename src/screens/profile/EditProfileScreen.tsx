import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuthBackground } from '../../components/auth';
import {
  Button,
  RetryMessage,
  ScreenHeader,
  Text,
  TextField,
} from '../../components/common';
import { ProfileAvatar } from '../../components/profile';
import { useEditProfileForm } from '../../hooks/profile/useEditProfileForm';
import { useCurrentUserId, useProfile } from '../../hooks/profile/useProfile';
import { RootStackParamList } from '../../routes/types';
import { useTheme } from '../../theme';
import { UserProfile } from '../../types/profile';

type Props = NativeStackScreenProps<RootStackParamList, 'EditProfile'>;

const HEADER_TOP_GAP = 4;
const BOTTOM_GAP = 20;

function EditProfileForm({
  profile,
  onSaved,
}: {
  profile: UserProfile;
  onSaved: () => void;
}) {
  const insets = useSafeAreaInsets();
  const { bind, submit, isSaving, changePhoto, isChangingPhoto } =
    useEditProfileForm(profile, onSaved);

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, BOTTOM_GAP) },
        ]}
      >
        <View className="h-[169px] items-center justify-center gap-1">
          <ProfileAvatar
            source={profile.avatar}
            variant="own"
            onPress={changePhoto}
            isBusy={isChangingPhoto}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ busy: isChangingPhoto }}
            hitSlop={10}
            disabled={isChangingPhoto}
            onPress={changePhoto}
            className="h-[27px] justify-center"
          >
            <Text variant="inputTag" tone="tertiary">
              {isChangingPhoto ? 'Updating photo…' : 'Change photo'}
            </Text>
          </Pressable>
        </View>
        <View className="flex-1 gap-3">
          <View className="gap-6">
            <TextField
              label="Display name"
              isRequired
              autoCapitalize="words"
              autoComplete="name"
              maxLength={40}
              returnKeyType="next"
              {...bind('name')}
            />
            <TextField
              label="Location"
              isRequired
              autoCapitalize="words"
              maxLength={60}
              returnKeyType="done"
              onSubmitEditing={submit}
              {...bind('areaName')}
            />
          </View>
          <Text variant="inputData" tone="disabled">
            Email and phone are managed under Settings → Account.
          </Text>
        </View>
        <Button label="Save Changes" isLoading={isSaving} onPress={submit} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function EditProfileScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const userId = useCurrentUserId() ?? '';
  const { profile, isLoading, isError, retry } = useProfile(userId);

  const renderBody = () => {
    if (isLoading) {
      return (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color={colors.TEXT_TERTIARY} />
        </View>
      );
    }
    if (isError || !profile) {
      return (
        <View className="flex-1 justify-center">
          <RetryMessage
            message="We couldn't load your profile."
            onRetry={retry}
          />
        </View>
      );
    }
    return <EditProfileForm profile={profile} onSaved={navigation.goBack} />;
  };

  return (
    <AuthBackground>
      <View style={{ paddingTop: insets.top + HEADER_TOP_GAP }}>
        <ScreenHeader
          title="Edit Profile"
          align="center"
          onBack={navigation.goBack}
        />
      </View>
      {renderBody()}
    </AuthBackground>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { flexGrow: 1, paddingHorizontal: 20 },
});

export default EditProfileScreen;
