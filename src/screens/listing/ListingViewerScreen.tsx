import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useCallback } from 'react';
import { FlatList, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeftIcon } from '../../../assets/icons';
import { CircleButton } from '../../components/common';
import { FeedItem, FeedItemAction } from '../../components/feed';
import { ListingSheetHost } from '../../components/listing';
import { useListingNavigation } from '../../hooks/listing/useListingNavigation';
import { useListingSheets } from '../../hooks/listing/useListingSheets';
import { RootStackParamList } from '../../routes/types';
import { Listing } from '../../types/listing';

type Props = NativeStackScreenProps<RootStackParamList, 'ListingViewer'>;

const BACK_TOP_GAP = 3;
const BOTTOM_GAP = 12;

/** Full-screen, swipeable view of listings opened from a grid. */
export function ListingViewerScreen({ navigation, route }: Props) {
  const { listings, index } = route.params;
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { sheet, setSheet, dialog, setDialog } = useListingSheets();
  const listingNavigation = useListingNavigation();

  const openSheet = useCallback(
    (type: FeedItemAction, listing: Listing) => setSheet({ type, listing }),
    [setSheet],
  );

  return (
    <View className="flex-1 bg-black">
      <FlatList
        data={listings}
        keyExtractor={listing => listing.id}
        initialScrollIndex={index}
        renderItem={({ item }) => (
          <FeedItem
            listing={item}
            width={width}
            height={height}
            bottomInset={Math.max(insets.bottom, BOTTOM_GAP)}
            onAction={openSheet}
          />
        )}
        getItemLayout={(_, itemIndex) => ({
          length: height,
          offset: height * itemIndex,
          index: itemIndex,
        })}
        pagingEnabled
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        windowSize={3}
      />
      <View
        pointerEvents="box-none"
        style={{ top: insets.top + BACK_TOP_GAP }}
        className="absolute left-4"
      >
        <CircleButton accessibilityLabel="Back" onPress={navigation.goBack}>
          <ChevronLeftIcon width={16} height={16} />
        </CircleButton>
      </View>
      <ListingSheetHost
        sheet={sheet}
        dialog={dialog}
        onSheetChange={setSheet}
        onDialogChange={setDialog}
        {...listingNavigation}
        onListingGone={navigation.goBack}
      />
    </View>
  );
}

export default ListingViewerScreen;
