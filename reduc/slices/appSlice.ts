// reduc/slices/appSlice.ts
import { AppInitialState } from "@/lib/types";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: AppInitialState = {
  isAsideActive: false,
  isSidebarCollapsed: false, // Add this
};

const appSlice = createSlice({
  name: "app",
  initialState: initialState,
  reducers: {
    setisAsideActive(
      state,
      action: PayloadAction<AppInitialState["isAsideActive"]>
    ) {
      state.isAsideActive = action.payload;
    },
    // Add this new reducer
    setIsSidebarCollapsed(
      state,
      action: PayloadAction<AppInitialState["isSidebarCollapsed"]>
    ) {
      state.isSidebarCollapsed = action.payload;
    },
    // Optional: Add toggle reducer
    toggleSidebarCollapsed(state) {
      state.isSidebarCollapsed = !state.isSidebarCollapsed;
    },
  },
});

export const appReducer = appSlice.reducer;
export const appAction = appSlice.actions;