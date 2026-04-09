import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    // LocalStorage'dan ma'lumotni o'qiymiz
    user: localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null
};

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        addToUser: (state, action) => {
            state.user = action.payload; // action.payload = { firstName: 'Madiyar', phone: '...' }
            localStorage.setItem('user', JSON.stringify(action.payload));
        },
        logout: (state) => {
            state.user = null;
            localStorage.removeItem('user');
        }
    }
});

export const { addToUser, logout } = userSlice.actions;
export default userSlice.reducer;