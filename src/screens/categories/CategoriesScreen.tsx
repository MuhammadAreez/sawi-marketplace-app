import React from 'react';
import { FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuthBackground } from '../../components/auth';
import { CategoryCard } from '../../components/categories';
import { ScreenHeader } from '../../components/common';
import { useTabBarHeight } from '../../components/navigation';
import { useCategories } from '../../hooks/catalog/useCatalog';
import { CategoriesStackScreenProps } from '../../routes/types';

type Props = CategoriesStackScreenProps<'CategoryList'>;

const SIDE_PADDING = 16;
const GAP = 14;
const HEADER_TOP_GAP = 4;
const GRID_TOP_GAP = 28;

export function CategoriesScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const tabBarHeight = useTabBarHeight();
  const { categories } = useCategories();
  const cardWidth = (width - SIDE_PADDING * 2 - GAP) / 2;

  return (
    <AuthBackground>
      <FlatList
        data={categories}
        keyExtractor={category => category.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + HEADER_TOP_GAP,
            paddingBottom: tabBarHeight + GAP,
          },
        ]}
        ListHeaderComponent={
          <View style={{ marginBottom: GRID_TOP_GAP - GAP }} className="-mx-4">
            <ScreenHeader
              title="Categories"
              subtitle="Browse everything for sale in Dubai"
            />
          </View>
        }
        renderItem={({ item }) => (
          <CategoryCard
            name={item.name}
            image={item.image}
            listingCount={item.listingCount}
            width={cardWidth}
            onPress={() =>
              navigation.navigate('Subcategories', { categoryId: item.id })
            }
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </AuthBackground>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: SIDE_PADDING, gap: GAP },
  row: { gap: GAP },
});

export default CategoriesScreen;
