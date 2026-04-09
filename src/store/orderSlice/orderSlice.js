import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  orders: [], // Barcha buyurtmalar shu yerda saqlanadi
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    addOrder: (state, action) => {
      // Yangi buyurtmani ro'yxatning boshiga qo'shish
      state.orders.unshift(action.payload);
    },
  },
});

export const { addOrder } = orderSlice.actions;
export default orderSlice.reducer;