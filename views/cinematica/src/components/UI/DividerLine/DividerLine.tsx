import './DividerLine.scss'


export const DividerLine = ({ text = 'OU' }) => {
  return (
    <div className="divider">
      <span className="divider-line"></span>
      <span className="divider-text">{text}</span>
      <span className="divider-line"></span>
    </div>
  );
};