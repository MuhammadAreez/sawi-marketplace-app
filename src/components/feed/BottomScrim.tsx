import React from 'react';
import { BlackGradient, GradientStop } from '../common';

const STOPS: GradientStop[] = [
  { offset: 0.54969, opacity: 0.75 },
  { offset: 0.86121, opacity: 0.15 },
  { offset: 1, opacity: 0.053 },
];

/** Darkens the bottom of a feed photo so the white listing text stays legible. */
export function BottomScrim() {
  return <BlackGradient stops={STOPS} />;
}

export default BottomScrim;
