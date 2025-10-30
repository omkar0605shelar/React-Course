import { createStore } from 'redux';

const INITIAL_VALUE = {
  counter: 0,
  privacy: false
};

const counterReducer = (counterStore = INITIAL_VALUE, action) => {
  let newStore = counterStore;

  if (action.type === 'INCREMENT') {
    newStore = { ...counterStore, counter: counterStore.counter + 1 };
  } 
  else if (action.type === 'DECREMENT') {
    newStore = { ...counterStore, counter: counterStore.counter - 1 };
  } 
  else if (action.type === 'ADDITION') {
    newStore = { ...counterStore, counter: counterStore.counter + Number(action.payload.number) };
  } 
  else if (action.type === 'SUBSTRACTION') {
    newStore = { ...counterStore, counter: counterStore.counter - Number(action.payload.number) };
  } 
  else if (action.type === 'PRIVACY_TOGGLE') {
    newStore = { ...counterStore, privacy: !counterStore.privacy };
  }

  return newStore;
};

const counterStore = createStore(counterReducer);

export default counterStore;