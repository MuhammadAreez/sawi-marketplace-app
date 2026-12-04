import React from 'react';
import { View } from 'react-native';
import { Text } from '../../components/common';
import { SettingsLayout } from '../../components/settings';
import { LEGAL_DOCUMENTS } from '../../content/legal';
import { LegalDocument } from '../../routes/types';
import { formatLongDate } from '../../utils/format';

/** Shown from Settings and from the sign-up terms, so it only needs these. */
type Props = {
  navigation: { goBack: () => void };
  route: { params: { document: LegalDocument } };
};

/** Terms of service or privacy policy, as short headed sections. */
export function LegalScreen({ navigation, route }: Props) {
  const { title, updatedAt, sections } = LEGAL_DOCUMENTS[route.params.document];

  return (
    <SettingsLayout title={title} onBack={navigation.goBack}>
      <View className="gap-1">
        <Text variant="inputData" tone="faint">
          {`Last updated ${formatLongDate(updatedAt)}`}
        </Text>
        {sections.map(section => (
          <View key={section.heading} className="gap-1">
            <Text
              variant="articleHeading"
              accessibilityRole="header"
              className="pt-3.5"
            >
              {section.heading}
            </Text>
            <Text variant="article" tone="reading">
              {section.body}
            </Text>
          </View>
        ))}
      </View>
    </SettingsLayout>
  );
}

export default LegalScreen;
