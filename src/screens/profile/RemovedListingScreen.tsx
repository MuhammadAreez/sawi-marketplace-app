import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuthBackground } from '../../components/auth';
import { AlertNotice, ScreenHeader, Text } from '../../components/common';
import { DetailRow, ListingPreviewCard } from '../../components/listing';
import { categoryPath } from '../../content/categories';
import { CONDITION_LABEL } from '../../content/listing';
import { RootStackParamList } from '../../routes/types';
import { formatMediaCount } from '../../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'RemovedListing'>;

const HEADER_TOP_GAP = 4;

/** What the owner sees for a listing an admin took down, and why. */
export function RemovedListingScreen({ navigation, route }: Props) {
  const { listing } = route.params;
  const insets = useSafeAreaInsets();

  const rows = [
    {
      label: 'Category',
      value: categoryPath(listing.categoryId, listing.subcategoryId),
    },
    {
      label: 'Media',
      value: formatMediaCount(listing.photos.length, listing.video ? 1 : 0),
    },
    { label: 'Condition', value: CONDITION_LABEL[listing.condition] },
    { label: 'Location', value: listing.areaName },
  ];

  return (
    <AuthBackground>
      <View style={{ paddingTop: insets.top + HEADER_TOP_GAP }}>
        <ScreenHeader
          title="Post Details"
          backIcon="close"
          onBack={navigation.goBack}
        />
      </View>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + 20 },
        ]}
      >
        <View className="gap-3">
          <ListingPreviewCard
            cover={listing.photos[0]}
            photoCount={listing.photos.length}
            title={listing.title}
            price={listing.price}
          />
          <Text variant="body2">{listing.description}</Text>
          <View className="gap-[5px]">
            {rows.map((row, index) => (
              <DetailRow
                key={row.label}
                label={row.label}
                value={row.value}
                isLast={index === rows.length - 1}
              />
            ))}
          </View>
        </View>
        <View className="pt-3">
          <AlertNotice
            message={
              listing.removalReason
                ? `This post was reported for “${listing.removalReason}” and has been taken down by the admin.`
                : 'This post has been taken down by the admin.'
            }
          />
        </View>
      </ScrollView>
    </AuthBackground>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, gap: 1 },
});

export default RemovedListingScreen;
