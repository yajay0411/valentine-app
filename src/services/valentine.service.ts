import { MAX_NO_COUNT, NO_BUTTON_PHRASES } from '@/constants';

export const getNoButtonText = (noCount: number): string => {
  return NO_BUTTON_PHRASES[Math.min(noCount, NO_BUTTON_PHRASES.length - 1)];
};

export const isNoButtonDisabled = (noCount: number): boolean => {
  return noCount >= MAX_NO_COUNT;
};

export const calculateYesButtonSize = (noCount: number): number => {
  return noCount * 10 + 16;
};
