import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import userReducerSlice from "./redux/reducers/userReducer";
import rootSaga from "./redux/saga/rootSaga";

const sagamiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: {
    user: userReducerSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(sagamiddleware),
});

sagamiddleware.run(rootSaga);
