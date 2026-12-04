import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, BackHandler, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AuthBackground } from '../../components/auth';
import {
  BoxBadge,
  ConfirmDialog,
  RetryMessage,
  ScreenHeader,
} from '../../components/common';
import {
  CategoryStep,
  DetailsStep,
  ListingPosted,
  PhotosStep,
  ReviewStep,
  StepProgress,
  SubcategoryStep,
} from '../../components/listingForm';
import { useOpenTab } from '../../hooks/common/useOpenTab';
import { useListing } from '../../hooks/listing/useListing';
import { useAskForNotifications } from '../../hooks/notifications/useAskForNotifications';
import {
  ListingForm,
  STEP_COUNT,
  useListingForm,
} from '../../hooks/listing/useListingForm';
import { RootStackParamList } from '../../routes/types';
import { useTheme } from '../../theme';
import { Listing } from '../../types/listing';

type Props = NativeStackScreenProps<RootStackParamList, 'CreateListing'>;

const HEADER_TOP_GAP = 4;

function FlowHeader({
  title,
  onBack,
  backIcon = 'close',
  children,
}: {
  title: string;
  onBack: () => void;
  backIcon?: 'back' | 'close';
  children?: React.ReactNode;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ paddingTop: insets.top + HEADER_TOP_GAP }}>
      <ScreenHeader title={title} backIcon={backIcon} onBack={onBack} />
      {children}
    </View>
  );
}

function CurrentStep({
  form,
  onSubmit,
}: {
  form: ListingForm;
  onSubmit: () => void;
}) {
  switch (form.step) {
    case 'category':
      return <CategoryStep onSelect={form.selectCategory} />;
    case 'subcategory':
      return (
        <SubcategoryStep
          categoryId={form.categoryId ?? ''}
          onSelect={form.selectSubcategory}
        />
      );
    case 'photos':
      return <PhotosStep form={form} />;
    case 'details':
      return <DetailsStep form={form} />;
    case 'review':
      return <ReviewStep form={form} onSubmit={onSubmit} />;
  }
}

type FlowProps = {
  listing?: Listing;
  onClose: () => void;
  onSaved: () => void;
};

/** The step-by-step form, shared by posting and editing. */
function ListingFlow({ listing, onClose, onSaved }: FlowProps) {
  const form = useListingForm(listing);
  const [isLeaving, setIsLeaving] = useState(false);
  // The subcategory step has no Back button, so the header takes that role.
  const isHeaderBack = form.step === 'subcategory';

  const requestClose = () => {
    if (form.isDirty) setIsLeaving(true);
    else onClose();
  };

  const handleHardwareBack = useRef<() => boolean>(() => false);
  handleHardwareBack.current = () => {
    const isAtStart =
      form.isFirstStep || (form.isEditing && form.step === 'review');
    if (isAtStart) requestClose();
    else form.back();
    return true;
  };

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () =>
      handleHardwareBack.current(),
    );
    return () => subscription.remove();
  }, []);

  return (
    <>
      <FlowHeader
        title={form.isEditing ? 'Edit Post' : 'New Post'}
        backIcon={isHeaderBack ? 'back' : 'close'}
        onBack={isHeaderBack ? form.back : requestClose}
      >
        <StepProgress current={form.stepNumber} total={STEP_COUNT} />
      </FlowHeader>
      <CurrentStep form={form} onSubmit={() => form.submit(onSaved)} />
      <ConfirmDialog
        visible={isLeaving}
        isCompact
        header={<BoxBadge />}
        title={
          form.isEditing ? 'Discard Your Changes?' : 'Leave Without Posting?'
        }
        message={
          form.isEditing
            ? 'Your edits to this listing will be lost.'
            : 'Your progress on this post will be lost.'
        }
        confirmLabel="Yes"
        onConfirm={() => {
          setIsLeaving(false);
          onClose();
        }}
        onCancel={() => setIsLeaving(false)}
      />
    </>
  );
}

function NewListing({
  onClose,
  onDone,
}: {
  onClose: () => void;
  onDone: () => void;
}) {
  const [round, setRound] = useState(0);
  const [isPosted, setIsPosted] = useState(false);
  const askForNotifications = useAskForNotifications();

  if (isPosted) {
    return (
      <ListingPosted
        onPostAnother={() => {
          setRound(current => current + 1);
          setIsPosted(false);
        }}
        onDone={onDone}
      />
    );
  }
  return (
    <ListingFlow
      key={round}
      onClose={onClose}
      onSaved={() => {
        setIsPosted(true);
        askForNotifications();
      }}
    />
  );
}

function EditListing({
  listingId,
  onClose,
}: {
  listingId: string;
  onClose: () => void;
}) {
  const { colors } = useTheme();
  const { listing, isLoading, isError, retry } = useListing(listingId);

  if (listing) {
    return (
      <ListingFlow listing={listing} onClose={onClose} onSaved={onClose} />
    );
  }
  return (
    <>
      <FlowHeader title="Edit Post" onBack={onClose} />
      <View className="flex-1 justify-center">
        {isLoading ? (
          <ActivityIndicator color={colors.TEXT_TERTIARY} />
        ) : isError ? (
          <RetryMessage
            message="We couldn't load this listing."
            onRetry={retry}
          />
        ) : null}
      </View>
    </>
  );
}

export function CreateListingScreen({ navigation, route }: Props) {
  const listingId = route.params?.listingId;
  const openTab = useOpenTab();

  return (
    <AuthBackground>
      {listingId ? (
        <EditListing listingId={listingId} onClose={navigation.goBack} />
      ) : (
        <NewListing
          onClose={navigation.goBack}
          onDone={() => openTab('Home')}
        />
      )}
    </AuthBackground>
  );
}

export default CreateListingScreen;
