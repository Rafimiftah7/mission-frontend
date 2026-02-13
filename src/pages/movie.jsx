import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

// Layout
import NavBar from "../components/Layout/NavBar";
import Header from "../components/Fragments/Header";
import Footer from "../components/Layout/Footer";

// Components
import TrailerModal from "../components/Layout/TrailerModal";
import MovieSection from "../components/Layout/MovieSection";
import Button from "../components/Elements/Button/Button.jsx";
import CardMovies from "../components/Fragments/CardMovies.jsx"; // Pastikan path ini benar

// Redux Actions
import {
  fetchPopularMovies,
  fetchTopRatedMovies,
  fetchUpcomingMovies,
  fetchNowPlayingMovies,
} from "../store/movieSlice";

import { showMovie } from "../store/uiSlice";
import { fetchFavorites } from "../store/favoriteSlice";

const MoviePage = () => {
  const dispatch = useDispatch();

  // Data dari Redux
  const { popular, topRated, upcoming, nowPlaying, searchResults, loading } =
    useSelector((state) => state.movie);

  const favorites = useSelector((state) => state.favorite.movies || []);
  const view = useSelector((state) => state.ui.view);

  // =========================================
  // 1. STATE UNTUK FILTER FAVORITE
  // =========================================
  const [keyword, setKeyword] = useState("");
  const [genre, setGenre] = useState("");
  const [sort, setSort] = useState("desc");

  useEffect(() => {
    dispatch(showMovie());
    dispatch(fetchPopularMovies());
    dispatch(fetchTopRatedMovies());
    dispatch(fetchUpcomingMovies());
    dispatch(fetchNowPlayingMovies());
    // Fetch awal favorite
    dispatch(fetchFavorites());
  }, [dispatch]);

  // =========================================
  // 2. HANDLER FILTER
  // =========================================
  const handleApplyFilter = () => {
    // Kirim parameter filter ke Redux (Backend/Local Logic)
    dispatch(fetchFavorites({ search: keyword, genre: genre, sort: sort }));
  };

  const handleReset = () => {
    setKeyword("");
    setGenre("");
    setSort("desc");
    dispatch(fetchFavorites()); // Reset ke data awal
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#181A1C] flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  // URL Helper untuk poster
  const imgBaseUrl = "https://image.tmdb.org/t/p/w500";

  return (
    <div className="bg-[#181A1C] min-h-screen">
      <NavBar />

      {/* Header hanya muncul di Home */}
      {view === "movie" && <Header />}

      <div className="max-w-[1300px] mx-auto px-4 md:px-6 py-10 flex flex-col gap-10 md:gap-14">
        {/* ==================== HOME VIEW ==================== */}
        {view === "movie" && (
          <>
            <MovieSection
              title="Now Playing"
              movies={nowPlaying}
              variant="landscape"
            />
            <MovieSection title="Movies" movies={popular} />
            <MovieSection title="Top Rated" movies={topRated} />
            <MovieSection title="Upcoming" movies={upcoming} />
          </>
        )}

        {/* ==================== SEARCH VIEW (Global Search) ==================== */}
        {view === "search" && (
          <div className="min-h-[80vh] pt-20 mt-4 flex flex-col">
            <h2 className="text-2xl font-bold text-white mb-6 border-l-4 border-yellow-500 pl-4">
              Search Results
            </h2>

            {searchResults && searchResults.length > 0 ? (
              <MovieSection title="" movies={searchResults} />
            ) : (
              <div className="flex-1 flex flex-col justify-center items-center text-center text-gray-400">
                <p className="text-xl font-semibold text-gray-300">
                  Film tidak ditemukan 😔
                </p>
                <Button
                  onClick={() => dispatch(showMovie())}
                  varian="mt-6 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-all"
                >
                  Kembali ke Home
                </Button>
              </div>
            )}
          </div>
        )}

        {/* ==================== FAVORITE VIEW ==================== */}
        {view === "favorite" && (
          <div className="min-h-[80vh] pt-20 mt-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 px-2 gap-4">
              <h3 className="text-white font-bold text-2xl md:text-3xl">
                Daftar Saya
              </h3>
            </div>
            {/* 3. ============== filter   */}
            <div className="bg-[#1f2123] p-4 rounded-lg mb-8 border border-gray-700 mx-2">
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Input Search Title */}
                <div className="flex-1">
                  <label className="text-xs text-gray-400 mb-1 block">
                    Cari Judul
                  </label>
                  <input
                    type="text"
                    placeholder="Avengers..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    className="w-full bg-[#161b22] border border-gray-600 text-white text-sm rounded px-3 py-2 focus:outline-none focus:border-blue-500 transition"
                  />
                </div>

                {/* Select Genre */}
                <div className="w-full lg:w-48">
                  <label className="text-xs text-gray-400 mb-1 block">
                    Genre
                  </label>
                  <select
                    value={genre}
                    onChange={(e) => setGenre(e.target.value)}
                    className="w-full bg-[#161b22] border border-gray-600 text-white text-sm rounded px-3 py-2 focus:outline-none focus:border-blue-500 cursor-pointer"
                  >
                    <option value="">Semua Genre</option>
                    <option value="Action">Action</option>
                    <option value="Drama">Drama</option>
                    <option value="Comedy">Comedy</option>
                    <option value="Horror">Horror</option>
                  </select>
                </div>

                {/* Select Sort */}
                <div className="w-full lg:w-48">
                  <label className="text-xs text-gray-400 mb-1 block">
                    Urutkan
                  </label>
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="w-full bg-[#161b22] border border-gray-600 text-white text-sm rounded px-3 py-2 focus:outline-none focus:border-blue-500 cursor-pointer"
                  >
                    <option value="desc">Terbaru (Newest)</option>
                    <option value="asc">Terlama (Oldest)</option>
                    <option value="rating_desc">Rating Tertinggi</option>
                    <option value="rating_asc">Rating Terendah</option>
                  </select>
                </div>

                {/* Action Buttons */}
                <div className="flex items-end gap-2">
                  <Button
                    onClick={handleApplyFilter}
                    varian="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded text-sm h-[38px] w-full lg:w-auto"
                  >
                    Filter
                  </Button>
                  <Button
                    onClick={handleReset}
                    varian="bg-gray-700 hover:bg-gray-600 text-white px-5 py-2 rounded text-sm h-[38px] w-full lg:w-auto"
                  >
                    Reset
                  </Button>
                </div>
              </div>
            </div>

            {/* GRID MOVIE FAVORITE */}
            {favorites.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4 px-2">
                {favorites.map((movie) => (
                  <CardMovies key={movie.id} variant="portrait">
                    <CardMovies.CardImage
                      img={`${imgBaseUrl}${movie.poster_path}`}
                      name={movie.title}
                    />
                    <CardMovies.Overlay
                      movie={movie}
                      original_title={movie.title}
                    />
                  </CardMovies>
                ))}
              </div>
            ) : (
              // Empty State
              <div className="flex flex-col items-center justify-center h-[40vh] text-center text-gray-400">
                <p className="text-lg md:text-xl font-bold text-white mb-2">
                  Film tidak ditemukan.
                </p>
                <p className="text-sm text-gray-500">
                  Coba ubah filter atau tambahkan film baru.
                </p>
                <Button
                  onClick={handleReset}
                  varian="mt-4 px-6 py-2 border border-gray-500 text-gray-300 hover:text-white hover:border-white rounded-full transition-all"
                >
                  Reset Filter
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      <Footer />
      <TrailerModal />
    </div>
  );
};

export default MoviePage;
