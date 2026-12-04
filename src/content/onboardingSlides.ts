import { ImageSourcePropType } from 'react-native';
import { images } from '../../assets/images';
import { Scheme } from '../theme';

type Percent = `${number}%`;

export type OnboardingSlide = {
  key: string;
  title: string;
  body: string;
  titleWidth: number;
  image: ImageSourcePropType;
  imageFrame: { width: Percent; height: Percent; left: Percent; top: Percent };
  fade: Record<Scheme, string>;
  tintHeight: Record<Scheme, number>;
};

const FADE_TO_BLACK =
  'linear-gradient(180deg, rgba(0,0,0,0) 34.714%, rgba(0,0,0,1) 72.818%)';
const FADE_TO_WHITE =
  'linear-gradient(180deg, rgba(255,255,255,0) 34.714%, rgba(255,255,255,1) 72.818%)';

export const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    key: 'discover',
    title: 'Your Next Find Is Only A Swipe Away',
    body: 'Cars, gadgets, fashion, and more — all in one feed.',
    titleWidth: 292,
    image: images.onboardCars,
    imageFrame: {
      width: '128.26%',
      height: '80.45%',
      left: '-11.97%',
      top: '0%',
    },
    fade: { dark: FADE_TO_BLACK, light: FADE_TO_WHITE },
    tintHeight: { dark: 587, light: 587 },
  },
  {
    key: 'sell',
    title: 'Turn Your Clutter\nInto Cash',
    body: 'List anything in under two minutes — no fees to get started.',
    titleWidth: 316,
    image: images.onboardHome,
    imageFrame: {
      width: '119.43%',
      height: '86.01%',
      left: '-19.43%',
      top: '0%',
    },
    fade: { dark: FADE_TO_BLACK, light: FADE_TO_WHITE },
    tintHeight: { dark: 587, light: 587 },
  },
  {
    key: 'connect',
    title: 'Go From A Quick Chat To A Handshake',
    body: 'Negotiate safely in-app and arrange pickup on your terms.',
    titleWidth: 305,
    image: images.onboardFashion,
    imageFrame: {
      width: '115.52%',
      height: '77.56%',
      left: '-10.91%',
      top: '-3.62%',
    },
    fade: {
      dark: 'linear-gradient(179.96deg, rgba(255,255,255,0) 0%, rgba(0,0,0,1) 64.923%)',
      light:
        'linear-gradient(180deg, rgba(255,255,255,0) 29.976%, rgba(255,255,255,1) 72.278%)',
    },
    tintHeight: { dark: 573, light: 639 },
  },
];
