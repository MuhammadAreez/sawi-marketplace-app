import { UserProfile } from '../../types/profile';
import { required } from '../../utils/validation';
import { FormValidators, useForm } from '../common/useForm';
import { useChangeAvatar } from './useChangeAvatar';
import { useUpdateProfile } from './useProfileActions';

type EditProfileValues = { name: string; areaName: string };

const validators: FormValidators<EditProfileValues> = {
  name: required('Display name is required'),
  areaName: required('Location is required'),
};

export function useEditProfileForm(profile: UserProfile, onSaved: () => void) {
  const form = useForm<EditProfileValues>(
    { name: profile.name, areaName: profile.areaName },
    validators,
  );
  const { save, isSaving } = useUpdateProfile();
  const { changePhoto, isChangingPhoto } = useChangeAvatar();

  const submit = () => {
    if (!form.validate()) return;
    save(
      {
        name: form.values.name.trim(),
        areaName: form.values.areaName.trim(),
      },
      onSaved,
    );
  };

  return {
    bind: form.bind,
    submit,
    isSaving,
    changePhoto,
    isChangingPhoto,
  };
}
