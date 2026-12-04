import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SearchLineIcon } from '../../../assets/icons';
import { Text } from '../common';

type Props = {
  query: string;
  suggestions: string[];
  onPick: (query: string) => void;
};

export function SuggestionList({ query, suggestions, onPick }: Props) {
  const trimmed = query.trim();
  const others = suggestions.filter(
    suggestion => suggestion.toLowerCase() !== trimmed.toLowerCase(),
  );

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      contentContainerClassName="px-4"
    >
      <Pressable
        accessibilityRole="button"
        onPress={() => onPick(trimmed)}
        className="flex-row items-center gap-3 border-b border-borderTertiary2 px-3 pb-4 pt-[13px] active:opacity-70"
      >
        <SearchLineIcon width={16} height={16} />
        <Text variant="inputTag" numberOfLines={1} className="flex-1">
          {`Search for "${trimmed}"`}
        </Text>
      </Pressable>
      <View className="pt-1">
        {others.map(suggestion => (
          <Pressable
            key={suggestion}
            accessibilityRole="button"
            onPress={() => onPick(suggestion)}
            className="px-3 py-[13px] active:opacity-70"
          >
            <Text variant="inputTag">{suggestion}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

export default SuggestionList;
