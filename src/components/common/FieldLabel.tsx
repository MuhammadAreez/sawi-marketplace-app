import React from 'react';
import { Text } from './Text';

type Props = { label: string; isRequired?: boolean };

export function FieldLabel({ label, isRequired = false }: Props) {
  return (
    <Text variant="inputTag">
      {label}
      {isRequired ? (
        <Text variant="inputTag" tone="error">
          {' *'}
        </Text>
      ) : null}
    </Text>
  );
}

export default FieldLabel;
