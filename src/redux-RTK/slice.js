import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: localStorage?.getItem("cartData")
    ? JSON.parse(localStorage?.getItem("cartData"))
    : [],
};

const addToCart = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action) => {
      state.items.push(action?.payload);
      localStorage?.setItem("cartData", JSON?.stringify(state?.items));
    },
    removeItem: (state, actions) => {
      const filteredItems = state?.items?.filter(
        (item) => item?.id !== actions?.payload?.id
      );

      state.items = filteredItems;
      localStorage?.setItem("cartData", JSON?.stringify(filteredItems));
    },
    clearCart: (state) => {
      state.items = [];
      localStorage?.setItem("cartData", JSON?.stringify([]));
    },
  },
});

export const { addItem, removeItem, clearCart } = addToCart?.actions;
export default addToCart?.reducer;
