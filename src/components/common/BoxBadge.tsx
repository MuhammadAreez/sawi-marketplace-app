import React from 'react';
import { BoxRemoveIcon } from '../../../assets/icons';
import { IllustrationBadge } from './IllustrationBadge';

/** Box with a cross over the brand dot, for empty and abandoned states. */
export function BoxBadge() {
  return (
    <IllustrationBadge
      dotOffset={{ left: 1.81, top: 15.42 }}
      icon={<BoxRemoveIcon width={78} height={78} />}
    />
  );
}

export default BoxBadge;
