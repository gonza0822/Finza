import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UiState {
  isSidebarOpen: boolean;
  isAuthenticated: boolean;
  pendingHref: string | null;
}

const initialState: UiState = {
  isSidebarOpen: false,
  isAuthenticated: false,
  pendingHref: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
    setSidebarOpen(state, action: PayloadAction<boolean>) {
      state.isSidebarOpen = action.payload;
    },
    setAuthenticated(state, action: PayloadAction<boolean>) {
      state.isAuthenticated = action.payload;
    },
    setPendingHref(state, action: PayloadAction<string>) {
      state.pendingHref = action.payload;
    },
    clearPendingHref(state) {
      state.pendingHref = null;
    },
  },
});

export const {
  toggleSidebar,
  setSidebarOpen,
  setAuthenticated,
  setPendingHref,
  clearPendingHref,
} = uiSlice.actions;
export const uiReducer = uiSlice.reducer;
