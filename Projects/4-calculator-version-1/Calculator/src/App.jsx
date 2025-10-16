import styles from './App.module.css'
import Display from './components/Display';
import ButtonsContainer from './components/ButtonsContainer';
import "bootstrap/dist/css/bootstrap.min.css";

function App() {

  let digits = ['C', 1, 2,'+', 3, 4, '-', 5, 6, '*', 7, 8, '/', '=',  9, 0, '.'];

  return (
    <>
      <div className={styles['calculator']}>
        <Display></Display>
        <ButtonsContainer digits={digits}></ButtonsContainer>
      </div>
    </>
  )
}

export default App