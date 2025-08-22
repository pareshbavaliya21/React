import style from "./Display.module.css";
const Display = ({ displayval }) => {
  return (
    <input type="text" className={style.display} value={displayval} readOnly />
  );
};
export default Display;
