import React from 'react';
import { MapPinIcon } from '../../../assets/icons';
import { Text, Toast } from '../common';

type Props = { areaName: string; onHide: () => void };

export function LocationSetToast({ areaName, onHide }: Props) {
  return (
    <Toast onHide={onHide} icon={<MapPinIcon width={20} height={20} />}>
      <Text variant="body1">
        {'Location set to '}
        <Text variant="body1" tone="tertiary">
          {areaName}
        </Text>
      </Text>
    </Toast>
  );
}

export default LocationSetToast;
