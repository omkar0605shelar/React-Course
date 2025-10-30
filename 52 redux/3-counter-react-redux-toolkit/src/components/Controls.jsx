import { useRef } from "react";
import { useDispatch } from "react-redux";
import { counterActions } from "../store";
import { privacyActions } from "../store";

const Controls = () => {
  const number = useRef();
  const dispatch = useDispatch();

  const handleIncrement = () => {
    dispatch(counterActions.increment());
  };

  const handleDecrement = () => {
    dispatch(counterActions.decrement());
  };

  const handlePrivacyToggle = () => {
    dispatch(privacyActions.toggle());
  };

  const handleAddition = () => {
    dispatch(counterActions.addition(number.current.value));
    number.current.value = "";
  };

  const handleSubstraction = () => {
    dispatch(counterActions.substraction(number.current.value));
    number.current.value = "";
  };

  return (
    <>
      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
        <button type="button" className="btn btn-primary" onClick={handleIncrement}>
          +1
        </button>
        <button type="button" className="btn btn-success" onClick={handleDecrement}>
          -1
        </button>
        <button type="button" className="btn btn-warning" onClick={handlePrivacyToggle}>
          Privacy Toggle
        </button>
      </div>

      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center control-row">
        <input
          type="text"
          placeholder="Enter number"
          ref={number}
          className="number-input"
        />
        <button className="btn btn-info" type="button" onClick={handleAddition}>
          Add
        </button>
        <button className="btn btn-danger" type="button" onClick={handleSubstraction}>
          Subtract
        </button>
      </div>
    </>
  );
};

export default Controls;
