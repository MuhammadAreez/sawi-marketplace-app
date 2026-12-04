import { useState } from 'react';
import { ImageSourcePropType } from 'react-native';
import {
  CAR_CATEGORY_ID,
  MAX_PHOTOS,
  MAX_VIDEO_SECONDS,
  OLDEST_CAR_YEAR,
} from '../../content/listing';
import { useLocationStore } from '../../store/locationStore';
import {
  Listing,
  ListingCondition,
  ListingMedia,
  ListingVideo,
} from '../../types/listing';
import { findArea } from '../../utils/geo';
import {
  digitsOnly,
  required,
  validateCarYear,
  validatePrice,
} from '../../utils/validation';
import { FieldBinding, FormValidators, useForm } from '../common/useForm';
import { useMediaPicker } from '../media/useMediaPicker';
import { useSaveListing } from './useSaveListing';

export type ListingStep =
  | 'category'
  | 'subcategory'
  | 'photos'
  | 'details'
  | 'review';

const STEPS: ListingStep[] = [
  'category',
  'subcategory',
  'photos',
  'details',
  'review',
];

/** The progress bar has four segments; review shares the last one. */
export const STEP_COUNT = 4;

export type ListingDetailsValues = {
  title: string;
  price: string;
  condition: string;
  areaName: string;
  description: string;
  make: string;
  model: string;
  year: string;
  mileage: string;
};

const VALIDATORS: FormValidators<ListingDetailsValues> = {
  title: required('Title is required'),
  price: validatePrice,
  condition: required('Choose a condition'),
  areaName: required('Location is required'),
};

const CAR_VALIDATORS: FormValidators<ListingDetailsValues> = {
  ...VALIDATORS,
  make: required('Make is required'),
  model: required('Model is required'),
  year: value => validateCarYear(value, OLDEST_CAR_YEAR),
  mileage: required('Mileage is required'),
};

const initialDetails = (
  listing: Listing | undefined,
  areaName: string,
): ListingDetailsValues => ({
  title: listing?.title ?? '',
  price: listing ? String(listing.price) : '',
  condition: listing?.condition ?? '',
  areaName: listing?.areaName ?? areaName,
  description: listing?.description ?? '',
  make: listing?.car?.make ?? '',
  model: listing?.car?.model ?? '',
  year: listing?.car ? String(listing.car.year) : '',
  mileage: listing?.car ? String(listing.car.mileageKm) : '',
});

const mediaId = (source: ImageSourcePropType, index: number) =>
  typeof source === 'object' && 'uri' in source && source.uri
    ? source.uri
    : `photo-${index}`;

const photosOf = (listing: Listing): ListingMedia[] =>
  listing.photos.map((source, index) => ({
    id: mediaId(source, index),
    source,
  }));

const withoutDuplicates = (current: ListingMedia[], added: ListingMedia[]) => {
  const ids = new Set(current.map(photo => photo.id));
  return [...current, ...added.filter(photo => !ids.has(photo.id))];
};

/**
 * State and rules for the post / edit listing flow. Editing starts on the
 * review step with everything filled in from `listing`.
 */
export function useListingForm(listing?: Listing) {
  const defaultAreaName = useLocationStore(
    state => findArea(state.areaId)?.name ?? '',
  );
  const [initialValues] = useState(() =>
    initialDetails(listing, defaultAreaName),
  );
  const [step, setStep] = useState<ListingStep>(
    listing ? 'review' : 'category',
  );
  const [categoryId, setCategoryId] = useState(listing?.categoryId ?? null);
  const [subcategoryId, setSubcategoryId] = useState(
    listing?.subcategoryId ?? null,
  );
  const [photos, setPhotos] = useState<ListingMedia[]>(() =>
    listing ? photosOf(listing) : [],
  );
  const [video, setVideo] = useState<ListingVideo | null>(
    listing?.video ?? null,
  );
  const [photoError, setPhotoError] = useState<string>();
  const [hasMediaChanges, setHasMediaChanges] = useState(false);

  const isCar = categoryId === CAR_CATEGORY_ID;
  const details = useForm(initialValues, isCar ? CAR_VALIDATORS : VALIDATORS);
  const picker = useMediaPicker();
  const { save, isSaving } = useSaveListing(listing?.id);

  const stepIndex = STEPS.indexOf(step);
  const isDirty =
    hasMediaChanges ||
    categoryId !== (listing?.categoryId ?? null) ||
    subcategoryId !== (listing?.subcategoryId ?? null) ||
    (Object.keys(initialValues) as (keyof ListingDetailsValues)[]).some(
      key => details.values[key] !== initialValues[key],
    );

  const changePhotos = (
    update: (current: ListingMedia[]) => ListingMedia[],
  ) => {
    setPhotos(update);
    setPhotoError(undefined);
    setHasMediaChanges(true);
  };

  const selectCategory = (id: string) => {
    if (id !== categoryId) {
      setCategoryId(id);
      setSubcategoryId(null);
    }
    setStep('subcategory');
  };

  const selectSubcategory = (id: string) => {
    setSubcategoryId(id);
    setStep('photos');
  };

  const next = () => {
    if (step === 'photos' && photos.length === 0) {
      setPhotoError('Add at least one photo to continue.');
      return;
    }
    if (step === 'details' && !details.validate()) return;
    setStep(STEPS[Math.min(stepIndex + 1, STEPS.length - 1)]);
  };

  const submit = (onSaved: (listing: Listing) => void) => {
    if (!categoryId || !subcategoryId) {
      setStep('category');
      return;
    }
    if (photos.length === 0) {
      setStep('photos');
      return;
    }
    if (!details.validate()) {
      setStep('details');
      return;
    }
    const values = details.values;
    save(
      {
        categoryId,
        subcategoryId,
        title: values.title.trim(),
        price: Number(values.price),
        condition: values.condition as ListingCondition,
        areaName: values.areaName.trim(),
        description: values.description.trim(),
        photos,
        video,
        car: isCar
          ? {
              make: values.make.trim(),
              model: values.model.trim(),
              year: Number(values.year),
              mileageKm: Number(values.mileage),
            }
          : null,
      },
      onSaved,
    );
  };

  return {
    step,
    stepNumber: Math.min(stepIndex + 1, STEP_COUNT),
    isEditing: Boolean(listing),
    /** When the listing being edited was first posted. */
    postedAt: listing?.createdAt,
    isDirty,
    isFirstStep: stepIndex === 0,
    categoryId,
    subcategoryId,
    isCar,
    photos,
    video,
    photoError,
    isPicking: picker.isPicking,
    values: details.values,
    errors: details.errors,
    bind: details.bind,
    /** Binds a numeric field, dropping anything but digits as it is typed. */
    bindDigits: (key: keyof ListingDetailsValues): FieldBinding => ({
      ...details.bind(key),
      onChangeText: text => details.setValue(key, digitsOnly(text)),
    }),
    setCondition: (condition: ListingCondition) =>
      details.setValue('condition', condition),
    isSaving,
    goTo: setStep,
    back: () => setStep(STEPS[Math.max(stepIndex - 1, 0)]),
    next,
    selectCategory,
    selectSubcategory,
    addPhotos: () =>
      picker.pickPhotos(MAX_PHOTOS - photos.length, picked =>
        changePhotos(current =>
          withoutDuplicates(current, picked).slice(0, MAX_PHOTOS),
        ),
      ),
    removePhoto: (id: string) =>
      changePhotos(current => current.filter(photo => photo.id !== id)),
    reorderPhotos: (ids: string[]) =>
      changePhotos(current =>
        ids
          .map(id => current.find(photo => photo.id === id))
          .filter((photo): photo is ListingMedia => Boolean(photo)),
      ),
    addVideo: () =>
      picker.pickVideo(MAX_VIDEO_SECONDS, picked => {
        setVideo(picked);
        setHasMediaChanges(true);
      }),
    removeVideo: () => {
      setVideo(null);
      setHasMediaChanges(true);
    },
    submit,
  };
}

export type ListingForm = ReturnType<typeof useListingForm>;
