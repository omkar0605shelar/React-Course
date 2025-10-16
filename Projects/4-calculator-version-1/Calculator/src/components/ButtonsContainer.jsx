import styles from './ButtonsContainer.module.css';

const ButtonsContainer = ({ digits }) => {
  return (
    <div className={styles['buttons-container']}>
      {digits.map((digit) => (
        <button key={digit} className={styles.button}>
          {digit}
        </button>
      ))}
    </div>
  );
};

export default ButtonsContainer;
