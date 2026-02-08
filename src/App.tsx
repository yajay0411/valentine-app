import { HeartTrail, YesClicked, YesNotClicked } from '@/components';
import { useHearts, useValentine } from '@/hooks';

export default function App() {
  const { hearts, handleMouseMove } = useHearts();
  const { yesPressed, yesButtonSize, noButtonText, isDisabled, handleNoClick, handleYesClick } =
    useValentine();

  return (
    <div className="valentine-container" onMouseMove={handleMouseMove}>
      {yesPressed ? (
        <YesClicked />
      ) : (
        <YesNotClicked
          yesButtonSize={yesButtonSize}
          noButtonText={noButtonText}
          isDisabled={isDisabled}
          onNoClick={handleNoClick}
          onYesClick={handleYesClick}
        />
      )}

      <HeartTrail hearts={hearts} />
    </div>
  );
}
