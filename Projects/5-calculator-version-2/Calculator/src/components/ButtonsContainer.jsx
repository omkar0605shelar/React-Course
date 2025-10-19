import styles from './ButtonsContainer.module.css';

const ButtonsContainer = ({ digits, handleOnChange}) => {
  return (
    <div className={styles['buttons-container']}>
      {digits.map((digit) => (
        <button 
          key={digit} 
          className={styles.button}
          onClick={(event) => {
            handleOnChange(digit);
          }}  
        >
          {digit}
        </button>
      )) 
      }
    </div>
  );
};

export default ButtonsContainer;