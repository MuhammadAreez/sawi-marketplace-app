import React from 'react';
import { ProfileEmptyState } from './ProfileEmptyState';

/** Confirmation shown right after blocking someone, on their profile or in a chat. */
export function BlockedUserNotice({ name }: { name: string }) {
  return (
    <ProfileEmptyState
      badge="check"
      title={`${name} Has Been Blocked`}
      message="They can no longer message you or view your listings."
    />
  );
}

export default BlockedUserNotice;
