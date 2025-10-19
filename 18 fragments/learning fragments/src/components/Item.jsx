import styles from './Item.module.css';

const Item = ({ foodItem, bought, handleBuyButtonClick }) => {
  
  return (
    <li className={`${styles['kg-item']} list-group-item ${bought  && 'active' }`}>
      <span className={styles['kg-span']}>
        {foodItem}
      </span>
      <button type='button' className={`${styles.button} btn btn-info`} onClick={(event) => {
        handleBuyButtonClick({foodItem}, event)
      }} >
        Buy
      </button>
    </li>
  );
};

export default Item;