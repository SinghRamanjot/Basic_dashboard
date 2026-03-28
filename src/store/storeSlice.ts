import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  stores: [], // Initial data will be loaded from storeData.js
};

const storeSlice = createSlice({
  name: "store",
  initialState,
  reducers: {
    addStore: (state, action) => {
      const newStore = { ...action.payload, seqNo: state.stores.length + 1 };
      state.stores.push(newStore); // Add a new store with the next seqNo
    },
    deleteStore: (state, action) => {
      state.stores = state.stores.filter(
        (store) => store.id !== action.payload
      ); // Delete store by ID
      // Reassign seqNo after deletion
      state.stores.forEach((store, index) => {
        store.seqNo = index + 1;
      });
    },
    updateStore: (state, action) => {
      const index = state.stores.findIndex(
        (store) => store.id === action.payload.id
      );
      if (index !== -1) {
        state.stores[index] = action.payload; // Update store by ID
      }
    },
    reorderStores: (state, action) => {
      const { startIndex, endIndex } = action.payload;
      const result = Array.from(state.stores);
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      // Reassign seqNo after reordering
      result.forEach((store, index) => {
        store.seqNo = index + 1;
      });
      state.stores = result; // Re-order stores
    },
    setStores: (state, action) => {
      state.stores = action.payload; // Set initial store data
    },
  },
});

export const { addStore, deleteStore, updateStore, reorderStores, setStores } =
  storeSlice.actions;
export default storeSlice.reducer;
