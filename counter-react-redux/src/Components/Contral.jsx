import { useRef } from "react";
import { useDispatch } from "react-redux";

const Contral = () => {
  const dispatch = useDispatch();
  const elementValue = useRef();

  const handleIncrement = () => {
    dispatch({ type: "INCREMENT" });
  };
  const handleDecrement = () => {
    dispatch({ type: "DECREMENT" });
  };
  const handleADD = () => {
    dispatch({
      type: "ADD",
      payload: {
        num: elementValue.current.value,
      },
    });
    elementValue.current.value = "";
  };
  const handleSub = () => {
    dispatch({
      type: "SUB",
      payload: {
        num: elementValue.current.value,
      },
    });
    elementValue.current.value = "";
  };
  const handlePrivacy = () => {
    dispatch({ type: "PRIVACY" });
  };
  return (
    <>
      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
        <button
          type="button"
          onClick={handleIncrement}
          className="btn btn-primary"
        >
          +1
        </button>

        <button
          type="button"
          onClick={handleDecrement}
          className="btn btn-success"
        >
          -1
        </button>
        <button
          type="button"
          onClick={handlePrivacy}
          className="btn btn-warning"
        >
          Privacy Toggle
        </button>
      </div>
      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center control-row">
        <input
          type="text"
          ref={elementValue}
          placeholder="Enter number"
          className="enter-no"
        />

        <button type="button" onClick={handleADD} className="btn btn-info">
          Add
        </button>
        <button type="button" onClick={handleSub} className="btn btn-danger">
          Sub
        </button>
      </div>
    </>
  );
};
export default Contral;
