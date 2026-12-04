import React from 'react';
import { View } from 'react-native';
import { AlertCircleIcon, BoxRemoveIcon } from '../../../assets/icons';
import { AuthBackground } from '../auth';
import { IllustrationBadge, StateMessage } from '../common';

const DOT_OFFSET = { left: 1.81, top: 15.42 };

function StateLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthBackground>
      <View className="flex-1 items-center justify-center px-4">
        {children}
      </View>
    </AuthBackground>
  );
}

type EmptyProps = { categoryName: string; onBrowse: () => void };

export function FeedEmptyState({ categoryName, onBrowse }: EmptyProps) {
  return (
    <StateLayout>
      <StateMessage
        badge={
          <IllustrationBadge
            dotOffset={DOT_OFFSET}
            icon={<BoxRemoveIcon width={78} height={78} />}
          />
        }
        title={`No Listings In ${categoryName} Yet`}
        body="Be the first to post here, or check out other categories."
        actionLabel="Browse Other Categories"
        onAction={onBrowse}
        isActionInset
      />
    </StateLayout>
  );
}

export function FeedErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <StateLayout>
      <StateMessage
        badge={
          <IllustrationBadge
            dotOffset={DOT_OFFSET}
            icon={<AlertCircleIcon width={68} height={68} />}
          />
        }
        title="Something Went Wrong"
        body="We couldn't load your feed. Check your connection and try again."
        actionLabel="Retry"
        onAction={onRetry}
      />
    </StateLayout>
  );
}
