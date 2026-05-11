import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchCampers } from "../services/api";

// Async Thunk: API isteği
export const getCampersThunk = createAsyncThunk(
  "campers/fetchAll",
  async (params, { rejectWithValue }) => {
    try {
      return await fetchCampers(params);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const campersSlice = createSlice({
  name: "campers",
  initialState: {
    items: [],
    favorites: JSON.parse(localStorage.getItem("favorites")) || [],
    isLoading: false,
    error: null,
    hasMore: true, // Daha fazla veri var mı kontrolü
  },
  reducers: {
    toggleFavorite: (state, action) => {
      const camperId = action.payload;
      if (state.favorites.includes(camperId)) {
        state.favorites = state.favorites.filter((id) => id !== camperId);
      } else {
        state.favorites.push(camperId);
      }
      localStorage.setItem("favorites", JSON.stringify(state.favorites));
    },
    clearItems: (state) => {
      state.items = []; // Filtre değiştiğinde listeyi sıfırlamak için
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCampersThunk.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getCampersThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        // Eğer 1. sayfadaysak listeyi yenile, değilsek üstüne ekle (Load More)
        if (action.meta.arg.page === 1) {
          state.items = action.payload;
        } else {
          state.items = [...state.items, ...action.payload];
        }
        // Gelen veri 4'ten azsa buton gizlenebilir
        state.hasMore = action.payload.length >= 4;
      })
      .addCase(getCampersThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { toggleFavorite, clearItems } = campersSlice.actions;
export default campersSlice.reducer;
