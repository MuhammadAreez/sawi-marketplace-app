import React from 'react';
import { Keyboard } from 'react-native';
import {
  LocationFlowMode,
  useLocationFlow,
} from '../../hooks/location/useLocationFlow';
import { Area } from '../../types/location';
import { BottomSheet } from '../common';
import { LocationPermissionPrimer } from './LocationPermissionPrimer';
import {
  LocationConfirm,
  LocationLocating,
  LocationPrompt,
  LocationSearch,
} from './LocationSheetContent';

type Props = {
  mode: LocationFlowMode;
  onConfirmed: (area: Area) => void;
  onDismiss?: () => void;
};

export function LocationSheet({ mode, onConfirmed, onDismiss }: Props) {
  const flow = useLocationFlow(mode, onConfirmed);

  const pickArea = (areaId: string) => {
    Keyboard.dismiss();
    flow.pickArea(areaId);
  };

  const renderStep = () => {
    switch (flow.step) {
      case 'prompt':
        return (
          <LocationPrompt
            onUseCurrent={flow.requestCurrentLocation}
            onSelect={flow.openSearch}
          />
        );
      case 'locating':
        return (
          <LocationLocating
            options={flow.options}
            selectedId={flow.pendingAreaId}
            hasSavedAreas={flow.hasSavedAreas}
          />
        );
      case 'confirm':
        return (
          <LocationConfirm
            options={flow.options}
            selectedId={flow.pendingAreaId}
            badge={flow.badge}
            onSelect={flow.selectArea}
            isShowingSavedArea={flow.isShowingSavedArea}
            errorReason={flow.errorReason}
            onErrorAction={
              flow.errorReason === 'denied'
                ? flow.openSettings
                : flow.requestCurrentLocation
            }
            onUseCurrent={flow.requestCurrentLocation}
            onConfirm={flow.confirm}
            onSelectDifferent={flow.openSearch}
          />
        );
      case 'search':
        return (
          <LocationSearch
            mode={mode}
            query={flow.query}
            onQueryChange={flow.setQuery}
            results={flow.searchResults}
            recentAreas={flow.recentAreas}
            popularAreas={flow.popularAreas}
            onPick={pickArea}
            onUseCurrent={flow.requestCurrentLocation}
          />
        );
    }
  };

  return (
    <>
      <BottomSheet
        onDismiss={onDismiss}
        onBack={flow.step === 'search' ? flow.closeSearch : undefined}
        height={flow.step === 'search' ? 'max' : undefined}
      >
        {renderStep()}
      </BottomSheet>
      <LocationPermissionPrimer
        visible={flow.isPrimerVisible}
        onAllow={flow.allowFromPrimer}
        onDismiss={flow.dismissPrimer}
      />
    </>
  );
}

export default LocationSheet;
