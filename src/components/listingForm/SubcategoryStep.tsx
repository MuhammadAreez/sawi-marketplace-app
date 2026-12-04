import React from 'react';
import { View } from 'react-native';
import { useSubcategories } from '../../hooks/catalog/useCatalog';
import { SubcategoryRow } from '../categories';
import { StepLayout } from './StepLayout';

type Props = {
  categoryId: string;
  onSelect: (id: string) => void;
};

export function SubcategoryStep({ categoryId, onSelect }: Props) {
  const { subcategories } = useSubcategories(categoryId);

  return (
    <StepLayout
      title="Choose A Subcategory"
      subtitle="Each listing goes in exactly one subcategory."
    >
      <View className="px-5 pt-3">
        {subcategories.map(subcategory => (
          <SubcategoryRow
            key={subcategory.id}
            name={subcategory.name}
            image={subcategory.image}
            onPress={() => onSelect(subcategory.id)}
          />
        ))}
      </View>
    </StepLayout>
  );
}

export default SubcategoryStep;
