import style from "./ButtonContainer.module.css";
const ButtonContainer = () => {
  const buttonnames = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "=",
    "9",
    "0",
    ".",
  ];
  return (
    <div className={style.buttoncontainer}>
      {buttonnames.map((buttonname) => (
        <button className={style.button}>{buttonname}</button>
      ))}
    </div>
  );
};
export default ButtonContainer;
