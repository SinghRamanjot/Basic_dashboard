import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  skus: [], // Initial data will be loaded from skuData.js
};

const skuSlice = createSlice({
  name: "sku",
  initialState,
  reducers: {
    addSku: (state, action) => {
      state.skus.push(action.payload); // Add a new SKU
    },
    deleteSku: (state, action) => {
      state.skus = state.skus.filter((sku) => sku.ID !== action.payload); // Delete SKU by ID
    },
    updateSku: (state, action) => {
      const index = state.skus.findIndex((sku) => sku.ID === action.payload.ID);
      if (index !== -1) {
        state.skus[index] = action.payload; // Update SKU by ID
      }
    },
    setSkus: (state, action) => {
      state.skus = action.payload; // Set initial SKU data
    },
  },
});

export const { addSku, deleteSku, updateSku, setSkus } = skuSlice.actions;
export default skuSlice.reducer;