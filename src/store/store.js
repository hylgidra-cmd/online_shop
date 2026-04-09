import { configureStore } from "@reduxjs/toolkit";
import basketReducer from "./basketSlice/basketSlice";
import favoriteReducer from "./favoriteSlice/favoriteSlice";
import userReducer from "./userSlice/userSlice";
import orderReducer from "./orderSlice/orderSlice"; // To'g'ri import

export const store = configureStore({
  reducer: {
    basket: basketReducer,
    favorite: favoriteReducer,
    orders: orderReducer,
    user: userReducer,
  },
});