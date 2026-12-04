import React from 'react';
import { Pressable, PressableProps } from 'react-native';

type Props = Omit<PressableProps, 'children' | 'className'> & {
  children: React.ReactNode;
  /** The last row drops its divider and bottom padding. */
  isLast: boolean;
};

/** A full-width tappable row in a sheet list, divided by a hairline. */
export function SheetRow({ children, isLast, ...props }: Props) {
  return (
    <Pressable
      {...props}
      className={`flex-row items-center justify-between px-0.5 active:opacity-60 ${
        isLast ? 'pt-3.5' : 'border-b border-borderTertiary2 py-3.5'
      }`}
    >
      {children}
    </Pressable>
  );
}

export default SheetRow;
