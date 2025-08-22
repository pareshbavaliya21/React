import { useSelector } from "react-redux";

const DisplayCounter = () => {
  const counterobj = useSelector((store) => store.counter);
  const counter = counterobj.counterval;
  return <p className="lead mb-4">Counter Current Value: {counter}</p>;
};
export default DisplayCounter;
