import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="w-full flex justify-between items-center font-semibold">
        <div className="flex items-center gap-2">
          <img
            onClick={() => navigate(-1)}
            className="w-8 bg-black p-2 rounded-2xl cursor-pointer"
            src="https://img.icons8.com/ios/50/ffffff/left.png"
            alt="back"
          />
          <img
            onClick={() => navigate(1)}
            className="w-8 bg-black p-2 rounded-2xl cursor-pointer"
            src="https://img.icons8.com/ios/50/ffffff/right.png"
            alt="forward"
          />
        </div>
        <div className="flex items-center gap-2">
          <p className="bg-white text-black text-[15px] px-4 py-1 rounded-2xl hidden md:block">
            Explore Premium
          </p>
          <p className="bg-black py-1 px-3 rounded-2xl text-[15px] cursor-pointer">
            Install App
          </p>
          <p className="bg-white text-black w-7 h-7 rounded-full flex items-center justify-center">
            S
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 mt-4">
        {["All", "Music", "Podcasts"].map((f) => (
          <p key={f} className="bg-white text-black px-4 py-1 rounded-2xl cursor-pointer text-sm">
            {f}
          </p>
        ))}
      </div>
    </>
  );
};

export default Navbar;