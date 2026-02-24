import NavBar from "../components/Layout/NavBar";
import SplashCursor from "../components/ReactBit/CursorSplash";

const Home = () => {
  return (
    <div className="w-full min-h-screen bg-1 bg-cover flex items-center relative overflow-hidden">
      
      <NavBar></NavBar>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 px-10 py-20">
        {/* LEFT */}
        <div className="">
          <p className="text-sm tracking-[3px] text-white uppercase">
            Movie Streaming Platform
          </p>

          <h1 className="text-6xl font-bold text-white mt-3">Movie Chill</h1>

          <p className="text-gray-300 mt-6 leading-relaxed">
            Movie Chill is a web-based platform designed to provide seamless access to an extensive library of films and TV shows across various devices. Featuring an intuitive interface, Movie Chill allows users to effortlessly browse and stream their favorite content instantly. The platform delivers tailored suggestions based on individual viewing patterns, helping audiences discover hidden gems they might otherwise miss. Furthermore, Movie Chill boasts a selection of exclusive original movies and series available only on this platform.
          </p>
        </div>

        {/* RIGHT */}
        <div className="flex justify-center items-center">
          <img
            src="https://res.cloudinary.com/dvym5vxsw/image/upload/v1766191504/ip_zrtbxv.png"
            className="w-[600px] absolute bottom-[-4%] rotate-6 drop-shadow-2xl"
            alt="app preview"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
