import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { CategoriesScreen } from '../../screens/categories/CategoriesScreen';
import { CategoryListingsScreen } from '../../screens/categories/CategoryListingsScreen';
import { SubcategoriesScreen } from '../../screens/categories/SubcategoriesScreen';
import { CategoriesStackParamList } from '../types';

const Stack = createNativeStackNavigator<CategoriesStackParamList>();

export function CategoriesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CategoryList" component={CategoriesScreen} />
      <Stack.Screen name="Subcategories" component={SubcategoriesScreen} />
      <Stack.Screen
        name="CategoryListings"
        component={CategoryListingsScreen}
      />
    </Stack.Navigator>
  );
}

export default CategoriesStack;
