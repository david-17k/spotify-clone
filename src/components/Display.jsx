import { useEffect, useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { albumsData } from "../assets/index.js";
import DisplayHome from "./DisplayHome";
import DisplayAlbum from "./DisplayAlbum";
import Navbar from "./Navbar";

const Display = () => {
  const displayRef = useRef();
  const location = useLocation();
  const isAlbum = location.pathname.includes("album");
  const albumId = isAlbum ? location.pathname.slice(-1) : "";

  useEffect(() => {
    if (isAlbum) {
      displayRef.current.style.background =
        `linear-gradient(${albumsData[albumId].bgColor}, #121212)`;
    } else {
      displayRef.current.style.background = "linear-gradient(#121212, #121212)";
    }
  }, [location]);

  return (
    <div
      ref={displayRef}
      className="w-[100%] m-2 px-6 pt-4 rounded bg-[#121212] lg:w-[75%] text-white overflow-auto"
    >
      <Navbar />
      <Routes>
        <Route path="/" element={<DisplayHome />} />
        <Route path="/album/:id" element={<DisplayAlbum />} />
      </Routes>
    </div>
  );
};

export default Display;