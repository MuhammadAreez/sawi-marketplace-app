import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuthBackground } from '../../components/auth';
import { SubcategoryRow } from '../../components/categories';
import { ScreenHeader } from '../../components/common';
import { useTabBarHeight } from '../../components/navigation';
import { findCategory } from '../../content/categories';
import { useSubcategories } from '../../hooks/catalog/useCatalog';
import { CategoriesStackScreenProps } from '../../routes/types';

type Props = CategoriesStackScreenProps<'Subcategories'>;

const HEADER_TOP_GAP = 4;
const LIST_TOP_GAP = 7;

export function SubcategoriesScreen({ navigation, route }: Props) {
  const { categoryId } = route.params;
  const insets = useSafeAreaInsets();
  const tabBarHeight = useTabBarHeight();
  const { subcategories } = useSubcategories(categoryId);

  return (
    <AuthBackground>
      <View style={{ paddingTop: insets.top + HEADER_TOP_GAP }}>
        <ScreenHeader
          title={findCategory(categoryId)?.name ?? 'Category'}
          onBack={navigation.goBack}
        />
      </View>
      <FlatList
        data={subcategories}
        keyExtractor={subcategory => subcategory.id}
        renderItem={({ item }) => (
          <SubcategoryRow
            name={item.name}
            image={item.image}
            listingCount={item.listingCount}
            onPress={() =>
              navigation.navigate('CategoryListings', {
                categoryId,
                subcategoryId: item.id,
              })
            }
          />
        )}
        style={{ marginTop: LIST_TOP_GAP }}
        contentContainerStyle={[
          styles.content,
          { paddingBottom: tabBarHeight + 16 },
        ]}
        showsVerticalScrollIndicator={false}
      />
    </AuthBackground>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 14, paddingTop: 4 },
});

export default SubcategoriesScreen;
