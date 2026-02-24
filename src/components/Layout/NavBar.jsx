import { useState, useEffect } from "react";
import { MdMovie } from "react-icons/md";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  IoCaretDown,
  IoPersonCircle,
  IoSearch,
  IoClose,
} from "react-icons/io5";

// Components
import Button from "../Elements/Button/Button.jsx";

// Icons
import { IoIosLogOut } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
import { FaHome } from "react-icons/fa";

// Actions
import { logoutUser } from "../../store/authSlice";
import { showMovie, showFavorite } from "../../store/uiSlice";
import { searchMovies } from "../../store/movieSlice";
import { showSearch } from "../../store/uiSlice";

const NavBar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // 1. Data User dari Redux Store
  const { user } = useSelector((state) => state.auth);
  const username = user ? user.username : "User";
  const fullname = user ? user.fullname : "";

  // State lokal
  const [openProfile, setOpenProfile] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // STATE: Untuk toggle search di mobile
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  // State untuk Search
  const [keyword, setKeyword] = useState("");

  // Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  // Handle Search Submit
  const handleSearch = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      dispatch(searchMovies(keyword));
      dispatch(showSearch());
      // Opsional: Tutup search mobile setelah submit agar hasil terlihat
      setShowMobileSearch(false);
    } else {
      dispatch(showMovie());
    }
  };

  // Logic Sembunyikan Navbar Item
  const hideAuthLinks =
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/movie";

  const hideMiddleMenu =
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/" ||
    location.pathname === "/profile";

  return (
    <nav
      className={`fixed z-50 flex items-center justify-between top-0 left-0 right-0 px-4 py-3 transition-all duration-300 gap-4
      ${
        scrolled || showMobileSearch
          ? "bg-[#0d1117]/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      {/* ============================================================== */}
      {/* 📱 MODE MOBILE SEARCH AKTIF: Tampilkan Input Full Width */}
      {/* ============================================================== */}
      {showMobileSearch ? (
        <div className="flex items-center w-full animate-in fade-in slide-in-from-top-2 duration-200">
          <form onSubmit={handleSearch} className="flex-1 relative">
            <input
              autoFocus
              type="text"
              placeholder="Search movies..."
              value={keyword}
              onChange={(e) => {
                setKeyword(e.target.value);
                if (e.target.value === "") dispatch(showMovie());
              }}
              className="w-full bg-[#161b22] border border-[#30363d] rounded-full pl-4 pr-10 py-2 text-white text-sm focus:border-gray-400 outline-none"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              <IoSearch size={18} />
            </button>
          </form>
          {/* Tombol Close (X) */}
          <button
            onClick={() => setShowMobileSearch(false)}
            className="ml-3 text-white p-1 hover:bg-gray-700 rounded-full"
          >
            <IoClose size={24} />
          </button>
        </div>
      ) : (
        /* ============================================================== */
        /* 💻 MODE NORMAL (Desktop & Mobile Default) */
        /* ============================================================== */
        <>
          {/* === LEFT LOGO === */}
          <div className="flex items-center gap-4 md:gap-10 shrink-0">
            <Link
              to="/movie"
              onClick={() => dispatch(showMovie())}
              className="flex items-center gap-2 font-bold text-white text-xl hover:text-gray-300 transition-colors"
            >
              <MdMovie className="text-3xl" />
              {/* Di Mobile, teks logo disembunyikan jika layar sangat kecil, opsional */}
              <span className="inline">Movie Chill</span>
            </Link>

            {!hideMiddleMenu && (
              <div className="hidden lg:block">
                <ul className="flex gap-6 text-sm font-semibold text-gray-300">
                  <li className="cursor-pointer hover:text-white transition-colors">
                    Series
                  </li>
                  <li className="cursor-pointer hover:text-white transition-colors">
                    Film
                  </li>
                  <li
                    onClick={() => dispatch(showFavorite())}
                    className="cursor-pointer hover:text-white transition-colors"
                  >
                    My Favorite
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* === CENTER SEARCH BAR (Desktop Only) === */}
          {!hideMiddleMenu && (
            <div className="flex-1 max-w-md mx-auto hidden sm:block">
              <form
                onSubmit={handleSearch}
                className="flex items-center bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1.5 focus-within:border-gray-400 focus-within:ring-1 focus-within:ring-gray-400 transition-all"
              >
                <input
                  type="text"
                  placeholder="Search movies..."
                  value={keyword}
                  onChange={(e) => {
                    setKeyword(e.target.value);
                    if (e.target.value === "") {
                      dispatch(showMovie());
                    }
                  }}
                  className="bg-transparent border-none text-white text-sm w-full outline-none focus:outline-none focus:ring-0 placeholder-gray-500"
                />
                <button
                  type="submit"
                  className="text-gray-400 hover:text-white transition-colors ml-2"
                >
                  <IoSearch size={20} />
                </button>
              </form>
            </div>
          )}

          {/* === RIGHT SIDE (Search Icon Mobile + Auth) === */}
          <div className="shrink-0 flex items-center gap-3">
            {/* 🔍 SEARCH ICON TRIGGER (Mobile Only) */}
            {!hideMiddleMenu && (
              <button
                onClick={() => setShowMobileSearch(true)}
                className="text-white sm:hidden p-1"
              >
                <IoSearch size={24} />
              </button>
            )}

            {!hideAuthLinks && !user && (
              <div className="flex items-center gap-2 sm:gap-4">
                <Link
                  to="/login"
                  className="text-white px-3 py-1.5 sm:px-4 rounded-md border border-white hover:border-gray-400 text-xs sm:text-sm font-medium transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="text-white px-3 py-1.5 sm:px-4 rounded-md border border-white hover:border-gray-400 text-xs sm:text-sm font-medium transition-colors"
                >
                  Register
                </Link>
              </div>
            )}

            {user && (
              <div className="relative">
                <button
                  onClick={() => setOpenProfile(!openProfile)}
                  className="flex items-center gap-1 cursor-pointer focus:outline-none"
                >
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt="profile"
                      className="w-8 h-8 rounded-full border border-gray-600 object-cover"
                    />
                  ) : (
                    <IoPersonCircle className="w-8 h-8 text-gray-400" />
                  )}
                  <IoCaretDown className="text-gray-400 text-xs mt-1" />
                </button>

                {/* Dropdown Menu */}
                {openProfile && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setOpenProfile(false)}
                    ></div>
                    {/* // ======================= fullname */}
                    <div className="absolute right-0 mt-2 w-64 bg-[#161b22] border border-[#30363d] rounded-md shadow-xl py-2 z-50 text-sm animate-in fade-in zoom-in-95 duration-100">
                      <div className="px-4 py-2 border-b border-[#30363d]">
                        <div className="flex items-center gap-3">
                          <img
                            src={user.avatar}
                            alt="profile"
                            className="w-8 h-8 rounded-full border border-gray-600 object-cover"
                          />
                          <div className="flex flex-col">
                            <p className="font-bold text-white truncate">
                              {username}
                            </p>
                            {fullname && (
                              <p className="text-xs text-gray-500 truncate">
                                {fullname}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="py-2">
                        {/* Mobile Favorite */}
                        <Button
                          onClick={() => {
                            dispatch(showFavorite());
                            setOpenProfile(false);
                          }}
                          varian="lg:hidden block w-full text-left px-4 py-1.5 text-gray-300 hover:bg-[#1f6feb] hover:text-white transition-colors"
                        >
                          <div className="flex">
                            <MdMovie className="mt-0.5 mr-2" />
                            My Favorite
                          </div>
                        </Button>

                        {/* // ======================= Profile */}
                        <Button
                          onClick={() => {
                            navigate("/profile");
                            setOpenProfile(false);
                          }}
                          varian="block w-full text-left px-4 py-1.5 text-gray-300 hover:bg-[#1f6feb] hover:text-white transition-colors"
                        >
                          <div className="flex">
                            <CgProfile className="mt-0.5 mr-2" />
                            Profile
                          </div>
                        </Button>
                        {/* // ======================= Home */}

                        <Button
                          onClick={() => {
                            navigate("/movie");
                            setOpenProfile(false);
                          }}
                          varian="block w-full text-left px-4 py-1.5 text-gray-300 hover:bg-[#1f6feb] hover:text-white transition-colors"
                        >
                          <div className="flex">
                            <FaHome className="mt-0.5 mr-2" />
                            Home
                          </div>
                        </Button>
                      </div>
                      {/* // ======================= Logout */}
                      <div className="pt-2 border-t border-[#30363d]">
                        <Button
                          onClick={handleLogout}
                          varian="block w-full text-left px-4 py-1.5 text-gray-300 hover:bg-[#1f6feb] hover:text-white transition-colors"
                        >
                          <div className="flex">
                            <IoIosLogOut className="mt-0.5 mr-2" />
                            Logout
                          </div>
                        </Button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </nav>
  );
};

export default NavBar;
