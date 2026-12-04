import React from 'react';
import { Pressable, View } from 'react-native';
import { LegalDocument } from '../../routes/types';
import { Checkbox, FieldMessage, Text } from '../common';

const LINK_HIT_SLOP = { top: 14, bottom: 14, left: 4, right: 4 };

type Props = {
  agreed: boolean;
  onChange: (value: boolean) => void;
  onOpenDocument: (document: LegalDocument) => void;
  error?: string;
};

function DocumentLink({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="link"
      hitSlop={LINK_HIT_SLOP}
      onPress={onPress}
    >
      <Text variant="inputData" tone="tertiary" className="underline">
        {label}
      </Text>
    </Pressable>
  );
}

export function TermsAgreement({
  agreed,
  onChange,
  onOpenDocument,
  error,
}: Props) {
  return (
    <View>
      <View className="h-9 justify-end">
        <View className="flex-row flex-wrap items-center gap-2.5">
          <Checkbox
            checked={agreed}
            onChange={onChange}
            accessibilityLabel="I agree to the Terms of Service and Privacy Policy"
          />
          <View className="flex-shrink flex-row flex-wrap items-center">
            <Text variant="inputData">{'I agree to the '}</Text>
            <DocumentLink
              label="Terms of Service"
              onPress={() => onOpenDocument('terms')}
            />
            <Text variant="inputData">{' and '}</Text>
            <DocumentLink
              label="Privacy Policy"
              onPress={() => onOpenDocument('privacy')}
            />
          </View>
        </View>
      </View>
      {error ? <FieldMessage message={error} className="mt-1.5" /> : null}
    </View>
  );
}

export default TermsAgreement;
