import { IMAGES } from '@/constants';

interface YesNotClickedProps {
  yesButtonSize: number;
  noButtonText: string;
  isDisabled: boolean;
  onNoClick: () => void;
  onYesClick: () => void;
}

export const YesNotClicked: React.FC<YesNotClickedProps> = ({
  yesButtonSize,
  noButtonText,
  isDisabled,
  onNoClick,
  onYesClick,
}) => {
  return (
    <>
      <img className="bear-image" alt="bear hugging" src={IMAGES.bearHugging} />
      <h1 className="main-text">Will you be my Valentine? </h1>
      <div className="button-container">
        <button
          className="yesBtn"
          style={{ fontSize: yesButtonSize, fontWeight: yesButtonSize }}
          onClick={onYesClick}
        >
          Yes
        </button>

        <button className={`noBtn ${isDisabled ? 'disabled' : ''}`} onClick={onNoClick}>
          {noButtonText}
        </button>
      </div>
    </>
  );
};
