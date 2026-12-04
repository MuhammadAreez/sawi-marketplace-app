import React from 'react';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { StyleSheet, View } from 'react-native';
import {
  AreaBadge,
  LocationFlowMode,
} from '../../hooks/location/useLocationFlow';
import { Area, LocationErrorReason } from '../../types/location';
import { Button, Text } from '../common';
import { AreaListItem } from './AreaListItem';
import { AreaOption } from './AreaOption';
import { CurrentLocationRow } from './CurrentLocationRow';
import { LocationErrorAlert } from './LocationErrorAlert';
import { LocationSearchField } from './LocationSearchField';
import { NoAreasFound } from './NoAreasFound';
import { SheetHeader } from './SheetHeader';

const SUBTITLE = 'We use it to show listings near you.';

function SheetActions({ children }: { children: React.ReactNode }) {
  return <View className="w-full gap-2.5 pt-3.5">{children}</View>;
}

type PromptProps = { onUseCurrent: () => void; onSelect: () => void };

export function LocationPrompt({ onUseCurrent, onSelect }: PromptProps) {
  return (
    <>
      <SheetHeader
        title="Where Are You?"
        subtitle="We use it to show listings near you. You can change it anytime from Home."
      />
      <SheetActions>
        <Button label="Use my current location" onPress={onUseCurrent} />
        <Button variant="outline" label="Select Location" onPress={onSelect} />
      </SheetActions>
    </>
  );
}

type OptionListProps = {
  options: Area[];
  selectedId: string | null;
  badge: AreaBadge | null;
  onSelect?: (areaId: string) => void;
};

function AreaOptionList({
  options,
  selectedId,
  badge,
  onSelect,
}: OptionListProps) {
  return (
    <View className="w-full gap-[3px]">
      {options.map(area => (
        <AreaOption
          key={area.id}
          area={area}
          isSelected={area.id === selectedId}
          badge={badge?.areaId === area.id ? badge.label : undefined}
          onPress={onSelect ? () => onSelect(area.id) : undefined}
        />
      ))}
    </View>
  );
}

type LocatingProps = Omit<OptionListProps, 'badge' | 'onSelect'> & {
  hasSavedAreas: boolean;
};

export function LocationLocating({
  options,
  selectedId,
  hasSavedAreas,
}: LocatingProps) {
  return (
    <>
      <SheetHeader
        title="Finding Your Location…"
        subtitle="This only takes a moment."
      />
      {hasSavedAreas ? (
        <View className="w-full gap-1.5">
          <AreaOptionList
            options={options.slice(0, 2)}
            selectedId={selectedId}
            badge={
              selectedId ? { areaId: selectedId, label: 'Last used' } : null
            }
          />
          <CurrentLocationRow isLocating />
        </View>
      ) : null}
      <SheetActions>
        <Button label="Confirm location" disabled />
      </SheetActions>
    </>
  );
}

type ConfirmProps = OptionListProps & {
  isShowingSavedArea: boolean;
  errorReason: LocationErrorReason | null;
  onErrorAction: () => void;
  onUseCurrent: () => void;
  onConfirm: () => void;
  onSelectDifferent: () => void;
};

export function LocationConfirm({
  isShowingSavedArea,
  errorReason,
  onErrorAction,
  onUseCurrent,
  onConfirm,
  onSelectDifferent,
  ...listProps
}: ConfirmProps) {
  return (
    <>
      <SheetHeader
        title={
          isShowingSavedArea ? 'Current Location' : 'Confirm Your Location'
        }
        subtitle={SUBTITLE}
      />
      {errorReason ? (
        <LocationErrorAlert reason={errorReason} onAction={onErrorAction} />
      ) : null}
      <View className="w-full">
        <AreaOptionList {...listProps} />
        {errorReason ? <CurrentLocationRow onPress={onUseCurrent} /> : null}
      </View>
      <SheetActions>
        <Button
          label="Confirm location"
          disabled={!listProps.selectedId}
          onPress={onConfirm}
        />
        <Button
          variant="outline"
          label={
            isShowingSavedArea
              ? 'Select Location'
              : 'Select a different location'
          }
          onPress={onSelectDifferent}
        />
      </SheetActions>
    </>
  );
}

function AreaSection({
  title,
  areas,
  onPick,
}: {
  title: string;
  areas: Area[];
  onPick: (areaId: string) => void;
}) {
  if (areas.length === 0) return null;
  return (
    <View className="w-full">
      <Text variant="eyebrow" className="pt-[7px]">
        {title}
      </Text>
      {areas.map(area => (
        <AreaListItem
          key={area.id}
          area={area}
          onPress={() => onPick(area.id)}
        />
      ))}
    </View>
  );
}

type SearchProps = {
  mode: LocationFlowMode;
  query: string;
  onQueryChange: (value: string) => void;
  results: Area[];
  recentAreas: Area[];
  popularAreas: Area[];
  onPick: (areaId: string) => void;
  onUseCurrent: () => void;
};

export function LocationSearch({
  mode,
  query,
  onQueryChange,
  results,
  recentAreas,
  popularAreas,
  onPick,
  onUseCurrent,
}: SearchProps) {
  const isSearching = query.trim().length > 0;

  return (
    <>
      <SheetHeader
        title={mode === 'change' ? 'Change Location' : 'Select Location'}
      />
      <LocationSearchField value={query} onChangeText={onQueryChange} />
      {isSearching && results.length === 0 ? (
        <NoAreasFound />
      ) : (
        <>
          {isSearching ? null : (
            <>
              <CurrentLocationRow onPress={onUseCurrent} />
              <View className="h-px w-full bg-borderTertiary2" />
            </>
          )}
          <BottomSheetScrollView
            style={styles.list}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            showsVerticalScrollIndicator={false}
          >
            {isSearching ? (
              results.map(area => (
                <AreaListItem
                  key={area.id}
                  area={area}
                  onPress={() => onPick(area.id)}
                />
              ))
            ) : (
              <View className="gap-[18px]">
                <AreaSection
                  title="Recent"
                  areas={recentAreas}
                  onPick={onPick}
                />
                <AreaSection
                  title="Popular Areas"
                  areas={popularAreas}
                  onPick={onPick}
                />
              </View>
            )}
          </BottomSheetScrollView>
        </>
      )}
    </>
  );
}

const styles = StyleSheet.create({ list: { flexShrink: 1 } });
