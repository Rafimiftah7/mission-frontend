import Button from "../Elements/Button/Button";
import { IoAdd, IoCheckmark } from "react-icons/io5";
import { IoMdPlay } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { addToFavorite, removeFromFavorite } from "../../store/favoriteSlice";
import { playMovie } from "../../store/playerSlice";

const CardMovies = ({ children, variant = "portrait" }) => {
  return (
    <div
      className={`relative group overflow-hidden rounded-md cursor-pointer transition-all duration-300
        ${
          variant === "landscape"
            ? "w-[240px] h-[135px] md:w-[300px] md:h-[150px]" // Mobile: 240px, Desktop: 300px
            : "w-[140px] h-[210px] md:w-[200px] md:h-[280px]" // Mobile: 140px, Desktop: 200px
        }`}
    >
      {children}
    </div>
  );
};

const CardImage = ({ img, name }) => (
  <>
    {/* <div className="absolute right-1 top-0 h-[36px] w-[24px] md:h-[48px] md:w-[31px] bg-red-600 rounded-tr-lg rounded-bl-lg z-10">
      <p className="text-white ml-1 text-[10px] md:text-sm font-bold">Top</p>
    </div> */}

    <img
      src={img}
      alt={name}
      className="object-cover w-full h-full rounded-md transition-transform duration-300 group-hover:scale-110"
    />
  </>
);

const Overlay = ({ movie, original_title }) => {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorite.movies || []);

  if (!movie) return null;

  const favoriteItem = favorites.find((fav) => fav.title === movie.title);
  const isFavorite = !!favoriteItem;

  const handleFavorite = (e) => {
    e.stopPropagation();
    if (isFavorite) {
      dispatch(removeFromFavorite(favoriteItem.id));
    } else {
      const movieData = {
        title: movie.title,
        poster_path: movie.poster_path,
        release_date: movie.release_date,
        vote_average: movie.vote_average,
        genre: movie.vote_average > 7.5 ? "Action" : "Drama",
      };
      dispatch(addToFavorite(movieData));
    }
  };

  return (
    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-end p-2 md:p-4 z-20">
      <div className="flex flex-col gap-1 md:gap-2 w-full text-white">
        {/* Judul Responsif  */}
        <span className="font-bold text-xs md:text-sm line-clamp-1">
          {original_title}
        </span>

        <div className="flex gap-2">
          {/* TOMBOL PLAY */}
          <Button
            onClick={() => dispatch(playMovie(movie))}
            varian="flex items-center justify-center p-1.5 md:p-2 rounded-full border-2 border-gray-400 bg-black/40 hover:bg-gray-600 hover:border-white transition"
          >
            {/* Icon lebih kecil di HP */}
            <IoMdPlay color="white" className="w-4 h-4 md:w-5 md:h-5" />
          </Button>

          {/* TOMBOL FAVORITE */}
          <Button
            onClick={handleFavorite}
            varian="flex items-center justify-center p-1.5 md:p-2 rounded-full border-2 border-gray-400 bg-black/40 hover:bg-gray-600 hover:border-white transition"
          >
            {isFavorite ? (
              <IoCheckmark className="text-green-400 w-4 h-4 md:w-5 md:h-5" />
            ) : (
              <IoAdd className="text-white w-4 h-4 md:w-5 md:h-5" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

CardMovies.CardImage = CardImage;
CardMovies.Overlay = Overlay;

export default CardMovies;
