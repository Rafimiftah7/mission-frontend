import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  view: "movie", // movie | favorite
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    showMovie: (state) => {
      state.view = "movie";
    },
    showFavorite: (state) => {
      state.view = "favorite";
    },
    showSearch: (state) => {
      state.view = "search";
    },
  },
});

export const { showMovie, showFavorite, showSearch } = uiSlice.actions;
export default uiSlice.reducer;
