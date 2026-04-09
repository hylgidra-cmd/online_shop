import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    // LocalStorage-dan ma'lumotlarni o'qish (sahifa yangilanganda o'chib ketmasligi uchun)
    favorite: JSON.parse(localStorage.getItem("favorites")) || [],
};

const favoriteSlice = createSlice({
    name: "favorite",
    initialState,
    reducers: {
        toggleFavorite: (state, action) => {
            const product = action.payload;
            const isExist = state.favorite.find((item) => item.id === product.id);

            if (isExist) {
                // Agar mahsulot allaqachon bo'lsa, uni o'chiramiz
                state.favorite = state.favorite.filter((item) => item.id !== product.id);
            } else {
                // Agar yo'q bo'lsa, qo'shamiz
                state.favorite.push(product);
            }

            // O'zgarishlarni LocalStorage-ga saqlaymiz
            localStorage.setItem("favorites", JSON.stringify(state.favorite));
        },
        // Agar bittada hamma sevimlilarni o'chirish kerak bo'lsa
        clearFavorites: (state) => {
            state.favorite = [];
            localStorage.removeItem("favorites");
        }
    },
});

export const { toggleFavorite, clearFavorites } = favoriteSlice.actions;
export default favoriteSlice.reducer;   