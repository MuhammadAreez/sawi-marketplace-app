import React from 'react';
import { View } from 'react-native';
import { CATEGORIES, subcategoriesOf } from '../../content/categories';
import { CategoryRow } from '../categories';
import { StepLayout } from './StepLayout';

export function CategoryStep({ onSelect }: { onSelect: (id: string) => void }) {
  return (
    <StepLayout
      title="What Are You Selling?"
      subtitle="Pick the category that fits best so buyers can find it."
    >
      <View className="px-5 pt-2">
        {CATEGORIES.map(category => (
          <CategoryRow
            key={category.id}
            name={category.name}
            image={category.image}
            subcategoryCount={subcategoriesOf(category.id).length}
            onPress={() => onSelect(category.id)}
          />
        ))}
      </View>
    </StepLayout>
  );
}

export default CategoryStep;
