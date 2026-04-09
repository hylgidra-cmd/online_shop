import { createSlice } from '@reduxjs/toolkit';

// LocalStorage'dan ma'lumotni yuklash
const initialState = {
    basket: JSON.parse(localStorage.getItem('basket')) || [],
};

const basketSlice = createSlice({
    name: 'basket',
    initialState,
    reducers: {
        // Savatga mahsulot qo'shish
        addToBasket: (state, action) => {
            const itemIndex = state.basket.findIndex((item) => item.id === action.payload.id);
            if (itemIndex >= 0) {
                // Agar mahsulot savatda bo'lsa, sonini oshiramiz
                state.basket[itemIndex].quantity += 1;
            } else {
                // Agar yo'q bo'lsa, yangi mahsulot sifatida qo'shamiz (quantity: 1 bilan)
                state.basket.push({ ...action.payload, quantity: 1 });
            }
            localStorage.setItem('basket', JSON.stringify(state.basket));
        },

        // Miqdorni oshirish (+)
        increaseQuantity: (state, action) => {
            const item = state.basket.find((i) => i.id === action.payload);
            if (item) {
                item.quantity += 1;
            }
            localStorage.setItem('basket', JSON.stringify(state.basket));
        },

        // Miqdorni kamaytirish (-)
        decreaseQuantity: (state, action) => {
            const item = state.basket.find((i) => i.id === action.payload);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
            }
            localStorage.setItem('basket', JSON.stringify(state.basket));
        },

        // Bittasini o'chirish
        deleteItem: (state, action) => {
            state.basket = state.basket.filter((item) => item.id !== action.payload);
            localStorage.setItem('basket', JSON.stringify(state.basket));
        },

        // Hammasini tozalash
        deleteAll: (state) => {
            state.basket = [];
            localStorage.removeItem('basket');
        },
    },
});

export const { addToBasket, increaseQuantity, decreaseQuantity, deleteItem, deleteAll } = basketSlice.actions;
export default basketSlice.reducer;