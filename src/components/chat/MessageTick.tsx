import React from 'react';
import { CheckDoubleIcon, CheckSingleIcon } from '../../../assets/icons';
import { useTheme } from '../../theme';
import { MessageStatus } from '../../types/chat';

const SIZE = 14;

/** One tick once sent, two once delivered, gold two once read. */
export function MessageTick({ status }: { status: MessageStatus }) {
  const { colors } = useTheme();
  switch (status) {
    case 'read':
      return <CheckDoubleIcon width={SIZE} height={SIZE} />;
    case 'delivered':
      return (
        <CheckDoubleIcon
          width={SIZE}
          height={SIZE}
          color={colors.BUBBLE_META}
        />
      );
    case 'sent':
      return <CheckSingleIcon width={SIZE} height={SIZE} />;
    default:
      return null;
  }
}

export default MessageTick;
