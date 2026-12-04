import React from 'react';
import { SuccessCheckIcon } from '../../../assets/icons';
import { IllustrationBadge } from './IllustrationBadge';

const CHECK_SIZE = 68.628;

export function SuccessBadge() {
  return (
    <IllustrationBadge
      dotOffset={{ left: 0, top: 17.82 }}
      icon={<SuccessCheckIcon width={CHECK_SIZE} height={CHECK_SIZE} />}
    />
  );
}

export default SuccessBadge;
