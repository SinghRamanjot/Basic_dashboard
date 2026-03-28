import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import skuReducer from "./skuSlice";
import storeReducer from "./storeSlice";

export const store = configureStore({
  reducer: { auth: authReducer, sku: skuReducer, store: storeReducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
