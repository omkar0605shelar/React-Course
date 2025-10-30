import { configureStore, createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    counterVal: 0
  },
  reducers: {
    increment: (state) => {
      state.counterVal++;
    },
    decrement: (state) => {
      state.counterVal--;
    },
    addition: (state, action) => {
      state.counterVal += Number(action.payload);
    },
    substraction: (state, action) => {
      state.counterVal -= Number(action.payload);
    }
  },
});

const privacySlice = createSlice({
  name:'privacy', 
  initialState : {
    privacy : false,
  },
  reducers:{
    toggle: (state) => {
      state.privacy = !state.privacy
    }
  }
})

const counterStore = configureStore({
  reducer: {
    counter: counterSlice.reducer,
    privacy : privacySlice.reducer
  },
});

export const counterActions = counterSlice.actions;
export const privacyActions = privacySlice.actions;

export default counterStore;