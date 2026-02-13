import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

// Slick
import Slick from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Assets
import ArrowRight from "../../assets/img/arrow-right.png";
import ArrowLeft from "../../assets/img/arrow-left.png";

// Components
import CardMovies from "../Fragments/CardMovies";

// Redux
import { fetchMovieTrailer, fetchSimilarMovies } from "../../store/movieSlice";
import { closePlayer } from "../../store/playerSlice";
import { IoClose } from "react-icons/io5";

const Slider = Slick.default;

// Custom Arrows
const NextArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    className="absolute right-[-5px] md:right-[-20px] top-1/2 -translate-y-1/2 z-10 bg-black/70 p-2 md:p-3 rounded-full cursor-pointer hover:bg-black/90 transition"
  >
    <img src={ArrowRight} alt="next" className="w-4 h-4 md:w-6 md:h-6" />
  </div>
);

const PrevArrow = ({ onClick }) => (
  <div
    onClick={onClick}
    className="absolute left-[-5px] md:left-[-20px] top-1/2 -translate-y-1/2 z-10 bg-black/70 p-2 md:p-3 rounded-full cursor-pointer hover:bg-black/90 transition"
  >
    <img src={ArrowLeft} alt="prev" className="w-4 h-4 md:w-6 md:h-6" />
  </div>
);

// Slider Settings Responsive
const sliderSetting = {
  dots: false,
  infinite: false,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 1,
  nextArrow: <NextArrow />,
  prevArrow: <PrevArrow />,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 4,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        arrows: false,
        centerMode: true,
        centerPadding: "40px",
      },
    },
  ],
};

// Modal
const TrailerModal = () => {
  const dispatch = useDispatch();

  // Player state
  const { activeMovie, isOpen } = useSelector((state) => state.player);

  // Movie state
  const { trailer, similar } = useSelector((state) => state.movie);

  // UI state
  const [showFull, setShowFull] = useState(false);

  const truncateText = (text, max = 150) => {
    if (!text) return "";
    return text.length > max ? text.slice(0, max) + "..." : text;
  };

  // Fetch trailer & similar when modal opens
  useEffect(() => {
    if (!activeMovie?.id) return;
    dispatch(fetchMovieTrailer(activeMovie.id));
    dispatch(fetchSimilarMovies(activeMovie.id));
    // Reset showFull state saat ganti film
    setShowFull(false);
  }, [activeMovie, dispatch]);

  if (!isOpen || !activeMovie) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={() => dispatch(closePlayer())}
    >
      <div
        className="relative w-full max-w-4xl bg-[#181A1C] rounded-xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* === TOMBOL CLOSE  === */}
        <button
          onClick={() => dispatch(closePlayer())}
          className="absolute top-2 right-2 z-20 p-2 bg-black/50 hover:bg-red-600 rounded-full text-white transition-colors"
        >
          <IoClose size={24} />
        </button>

        {/* ===== TRAILER  ===== */}
        <div className="w-full shrink-0 aspect-video bg-black relative">
          {trailer ? (
            <iframe
              key={trailer}
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${trailer}?autoplay=1&modestbranding=1&rel=0`}
              title="Movie Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-2">
              <div className="w-8 h-8 border-4 border-gray-600 border-t-white rounded-full animate-spin"></div>
              <p className="text-sm">Loading trailer...</p>
            </div>
          )}
        </div>

        {/* ===== CONTENT (Scrollable) ===== */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 text-white custom-scrollbar">
          <div className="flex flex-col gap-4 md:gap-6">
            {/* TITLE & INFO */}
            <div>
              <h2 className="text-xl md:text-3xl font-bold leading-tight">
                {activeMovie.title}
              </h2>
              <div className="flex items-center gap-3 text-xs md:text-sm text-gray-400 mt-2 font-medium">
                <span className="border border-gray-600 px-2 py-0.5 rounded">
                  {activeMovie.release_date
                    ? activeMovie.release_date.slice(0, 4)
                    : "N/A"}
                </span>
                <span className="flex items-center gap-1 text-yellow-400">
                  ⭐{" "}
                  {activeMovie.vote_average
                    ? activeMovie.vote_average.toFixed(1)
                    : "0.0"}
                </span>
                <span className="text-gray-500">•</span>
                <span>Movie</span>
              </div>
            </div>

            {/* OVERVIEW */}
            <div className="text-sm md:text-base text-gray-300 leading-relaxed font-light">
              <p>
                {showFull
                  ? activeMovie.overview
                  : truncateText(activeMovie.overview, 150)}
              </p>

              {activeMovie.overview?.length > 150 && (
                <button
                  onClick={() => setShowFull(!showFull)}
                  className="text-white font-medium hover:text-blue-400 hover:underline mt-1 transition-colors text-sm"
                >
                  {showFull ? "Show less" : "Read more"}
                </button>
              )}
            </div>

            {/* DIVIDER */}
            <hr className="border-gray-800" />

            {/* SIMILAR MOVIES */}
            {similar.length > 0 && (
              <div className="pb-4">
                <h3 className="text-lg font-semibold mb-4 text-gray-200">
                  Similar Movies
                </h3>

                {/* Wrapper slider agar arrow tidak tertutup */}
                <div className="px-3 md:px-4">
                  <Slider {...sliderSetting}>
                    {similar.map((movie) => (
                      <div key={movie.id} className="px-1 md:px-2 pb-2">
                        <CardMovies variant="portrait">
                          <CardMovies.CardImage
                            img={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                            name={movie.title}
                          />
                          <CardMovies.Overlay
                            movie={movie}
                            original_title={movie.title}
                          />
                        </CardMovies>
                      </div>
                    ))}
                  </Slider>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrailerModal;
