import React from 'react';
import { ImageSourcePropType } from 'react-native';
import { ConfirmDialog } from '../common';
import { ProfileAvatar } from './ProfileAvatar';

type Props = {
  visible: boolean;
  name: string;
  avatar: ImageSourcePropType | null;
  isVerified: boolean;
  isBlocking: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function BlockUserDialog({
  visible,
  name,
  avatar,
  isVerified,
  isBlocking,
  onConfirm,
  onCancel,
}: Props) {
  return (
    <ConfirmDialog
      visible={visible}
      header={
        <ProfileAvatar
          source={avatar}
          variant="other"
          isVerified={isVerified}
        />
      }
      title={`Block ${name}?`}
      message="You won't see each other's listings or be able to message. This can be undone anytime from Settings → Blocked Users."
      confirmLabel="Block"
      buttonLayout="row"
      isConfirming={isBlocking}
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  );
}

export default BlockUserDialog;
