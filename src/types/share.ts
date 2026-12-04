import { ImageSourcePropType } from 'react-native';

/** Someone the user has chatted with, offered as a share target. */
export type ShareContact = {
  id: string;
  name: string;
  avatar: ImageSourcePropType;
};
