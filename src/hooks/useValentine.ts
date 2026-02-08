import { useState, useCallback, useMemo } from 'react';

import { calculateYesButtonSize, getNoButtonText, isNoButtonDisabled } from '@/services';

export const useValentine = () => {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);

  const yesButtonSize = useMemo(() => calculateYesButtonSize(noCount), [noCount]);
  const noButtonText = useMemo(() => getNoButtonText(noCount), [noCount]);
  const isDisabled = useMemo(() => isNoButtonDisabled(noCount), [noCount]);

  const handleNoClick = useCallback(() => {
    if (isDisabled) return;
    setNoCount((prev) => prev + 1);
  }, [isDisabled]);

  const handleYesClick = useCallback(() => {
    setYesPressed(true);
  }, []);

  return {
    noCount,
    yesPressed,
    yesButtonSize,
    noButtonText,
    isDisabled,
    handleNoClick,
    handleYesClick,
  };
};
