import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: [],
  reducers: {
    toggleLike(state, action) {
      const exists = state.find(x => x.id === action.payload.id);
      if (exists) return state.filter(x => x.id !== action.payload.id);

      state.push(action.payload);
    },
  },
});

export const { toggleLike } = wishlistSlice.actions;
export default wishlistSlice.reducer;
