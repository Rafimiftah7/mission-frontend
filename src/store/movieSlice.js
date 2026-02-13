import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// 1. Setup Axios Instance (Biar gak ngulang ngetik URL & API Key)
const tmdb = axios.create({
  baseURL: import.meta.env.VITE_TMDB_BASE_URL,
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
    language: "en-US",
  },
});

// Helper biar codingan thunk gak panjang
const fetchMovies = async (endpoint, thunkAPI) => {
  try {
    const res = await tmdb.get(endpoint);
    return res.data.results;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.message);
  }
};

// === ASYNC THUNKS ===

export const fetchPopularMovies = createAsyncThunk(
  "movie/fetchPopular",
  (_, api) => fetchMovies("/movie/popular?page=1", api),
);

export const fetchTopRatedMovies = createAsyncThunk(
  "movie/fetchTopRated",
  (_, api) => fetchMovies("/movie/top_rated?page=1", api),
);

export const fetchUpcomingMovies = createAsyncThunk(
  "movie/fetchUpcoming",
  (_, api) => fetchMovies("/movie/upcoming?page=1", api),
);

export const fetchNowPlayingMovies = createAsyncThunk(
  "movie/fetchNowPlaying",
  (_, api) => fetchMovies("/movie/now_playing?page=1", api),
);

// Fetch Similar (Butuh Parameter ID)
export const fetchSimilarMovies = createAsyncThunk(
  "movie/fetchSimilar",
  (movieId, api) => fetchMovies(`/movie/${movieId}/similar?page=1`, api),
);

//  Fetch Search (Ini buat fitur Search Bar lu)
export const searchMovies = createAsyncThunk("movie/search", (keyword, api) =>
  fetchMovies(`/search/movie?query=${keyword}&page=1`, api),
);

// Fetch Trailer (Logic-nya beda sendiri jadi gak pake helper di atas)
export const fetchMovieTrailer = createAsyncThunk(
  "movie/fetchTrailer",
  async (movieId, thunkAPI) => {
    try {
      const res = await tmdb.get(`/movie/${movieId}/videos`);
      const trailer = res.data.results.find(
        (v) => v.type === "Trailer" && v.site === "YouTube",
      );
      return trailer ? trailer.key : null;
    } catch (err) {
      return thunkAPI.rejectWithValue("Gagal fetch trailer");
    }
  },
);

// === SLICE ===

const initialState = {
  popular: [],
  topRated: [],
  upcoming: [],
  nowPlaying: [],
  similar: [],
  searchResults: [],
  trailer: null,
  loading: false,
  error: null,
};

const movieSlice = createSlice({
  name: "movie",
  initialState,
  reducers: {
    // Kalo butuh clear search manual
    clearSearch: (state) => {
      state.searchResults = [];
    },
  },
  extraReducers: (builder) => {
    // group loading state biar gak ditulis berkali-kali
    const setPending = (state) => {
      state.loading = true;
      state.error = null;
    };
    const setRejected = (state, action) => {
      state.loading = false;
      state.error = action.payload;
    };

    builder
      // Popular
      .addCase(fetchPopularMovies.pending, setPending)
      .addCase(fetchPopularMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.popular = action.payload;
      })
      .addCase(fetchPopularMovies.rejected, setRejected)

      // Top Rated
      .addCase(fetchTopRatedMovies.pending, setPending)
      .addCase(fetchTopRatedMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.topRated = action.payload;
      })
      .addCase(fetchTopRatedMovies.rejected, setRejected)

      // Upcoming
      .addCase(fetchUpcomingMovies.pending, setPending)
      .addCase(fetchUpcomingMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.upcoming = action.payload;
      })
      .addCase(fetchUpcomingMovies.rejected, setRejected)

      // Now Playing
      .addCase(fetchNowPlayingMovies.pending, setPending)
      .addCase(fetchNowPlayingMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.nowPlaying = action.payload;
      })
      .addCase(fetchNowPlayingMovies.rejected, setRejected)

      // Similar
      .addCase(fetchSimilarMovies.fulfilled, (state, action) => {
        state.similar = action.payload;
      })

      // Search Result
      .addCase(searchMovies.pending, setPending)
      .addCase(searchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResults = action.payload;
      })
      .addCase(searchMovies.rejected, setRejected)

      // Trailer
      .addCase(fetchMovieTrailer.fulfilled, (state, action) => {
        state.trailer = action.payload;
      });
  },
});

export const { clearSearch } = movieSlice.actions;
export default movieSlice.reducer;
