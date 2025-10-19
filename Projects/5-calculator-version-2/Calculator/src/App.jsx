import styles from './App.module.css'
import Display from './components/Display';
import ButtonsContainer from './components/ButtonsContainer';
import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from 'react'; 
import { evaluate } from 'mathjs';

function App() {

  let digits = ['C', 1, 2,'+', 3, 4, '-', 5, 6, '*', 7, 8, '/', '=',  9, 0, '.'];

  let [calculation, setCalculation]  = useState('');

  const onChange = (digit) => {
    if(digit === 'C'){
      setCalculation('');
    }
    else if(digit === '='){
      const newCalculation = evaluate(calculation);
      setCalculation(newCalculation);
    }
    else{
      const newCalculation = calculation + digit;
      setCalculation(newCalculation);
    }
  }

  return (
    <>
      <div className={styles['calculator']}>
        <Display displayValue={calculation}></Display>
        <ButtonsContainer digits={digits} handleOnChange={onChange}></ButtonsContainer>
      </div>
    </>
  )
}

export default App