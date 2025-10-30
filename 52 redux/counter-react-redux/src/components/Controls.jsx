import { useDispatch } from "react-redux";
import { useRef } from "react";

const Controls = () => {
  const number = useRef();
  const dispatch = useDispatch();

  const handleIncrement = () => {
    dispatch({
      type:"INCREMENT",
    })
  }

  const handleDecrement = () => {
    dispatch({
      type:"DECREMENT",
    })
  }

  const handlePrivacyToggle = () => {
    dispatch({
      type:"PRIVACY_TOGGLE",
    })
  }

  const handleAddition = () => {
    dispatch({
      type:"ADDITION",
      payload:{
        number: number.current.value
      }
    })

    number.current.value="";
  }
  
  const handleSubstraction = () => {
    dispatch({
      type:"SUBSTRACTION",
      payload:{
        number: number.current.value
      }
    })
    number.current.value="";
  }

  return (
    <>
      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center"> 
        <button type="button" className="btn btn-primary" onClick={handleIncrement}>+1</button>
        <button type="button" className="btn btn-success" onClick={handleDecrement}>-1</button>
        <button type="button" className="btn btn-warning" onClick={handlePrivacyToggle}>Privacy Toggle</button>
      </div> 

      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center control-row"> 
        <input type="text" placeholder="Enter number" name="add" ref={number} className="number-input"/>
        <button
        className="btn btn-info"
        type="button"
        onClick={handleAddition}>
          Add
        </button>

        <button
        className="btn btn-danger"
        type="button"
        onClick={handleSubstraction}>
          Substract
        </button>
      </div> 
    </>
  )
}

export default Controls;