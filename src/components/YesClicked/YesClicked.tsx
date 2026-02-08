import { IMAGES } from '@/constants';

export const YesClicked: React.FC = () => {
  return (
    <>
      <img alt="bear kissing" src={IMAGES.bearKissing} />
      <div className="yay-text">Yay!!!</div>
    </>
  );
};
