import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import userSlice from './userSlice';
import userSaga from './userSaga';

const saga = createSagaMiddleware();

const store = configureStore({
  reducer: {
    user: userSlice,
  },
  middleware: (getDefault) => getDefault().concat(saga),
});

saga.run(userSaga);

export default store;
