import style from "./ButtonContainer.module.css";
const ButtonContainer = ({ onbuttonclick }) => {
  const buttonnames = [
    "1",
    "2",
    "3",
    "C",
    "4",
    "5",
    "6",
    "+",
    "7",
    "8",
    "9",
    "-",
    "0",
    "00",
    "=",
    "*",
    ".",
    "%",
    "**",
    "/",
  ];
  return (
    <div className={style.buttoncontainer}>
      {buttonnames.map((buttonname) => (
        <button
          className={style.button}
          onClick={() => onbuttonclick(buttonname)}
        >
          {buttonname}
        </button>
      ))}
    </div>
  );
};
export default ButtonContainer;
