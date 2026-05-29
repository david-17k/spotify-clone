import { useContext } from "react";
import { PlayerContext } from "../context/PlayerContext";

const Player = () => {
  const {
    seekBar, seekBG, seekSong,
    track, time,
    playerStatus, play, pause,
    previous, next,
  } = useContext(PlayerContext);

  return (
    <div className="h-[10%] bg-black flex justify-between items-center text-white px-4">
      <div className="hidden lg:flex items-center gap-4">
        <img className="w-12" src={track.image} alt={track.name} />
        <div>
          <p className="font-bold text-sm">{track.name}</p>
          <p className="text-gray-400 text-xs">{track.desc}</p>
        </div>
      </div>

      <div className="flex flex-col items-center gap-1 m-auto">
        <div className="flex gap-5 items-center">
          <svg onClick={previous} className="w-5 cursor-pointer" viewBox="0 0 24 24" fill="white">
            <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/>
          </svg>
          {playerStatus ? (
            <svg onClick={pause} className="w-8 cursor-pointer" viewBox="0 0 24 24" fill="white">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
            </svg>
          ) : (
            <svg onClick={play} className="w-8 cursor-pointer" viewBox="0 0 24 24" fill="white">
              <path d="M8 5v14l11-7z"/>
            </svg>
          )}
          <svg onClick={next} className="w-5 cursor-pointer" viewBox="0 0 24 24" fill="white">
            <path d="M6 18l8.5-6L6 6v12zM16 6h2v12h-2z"/>
          </svg>
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span>{time.currentTime.minute}:{time.currentTime.second}</span>
          <div
            ref={seekBG}
            onClick={seekSong}
            className="w-[40vw] max-w-[500px] bg-gray-600 rounded-full h-1 cursor-pointer"
          >
            <hr
              ref={seekBar}
              className="h-1 border-none w-0 bg-green-500 rounded-full"
            />
          </div>
          <span>{time.totalTime.minute}:{time.totalTime.second}</span>
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-2 opacity-75">
        <svg className="w-5" viewBox="0 0 24 24" fill="white">
          <path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/>
        </svg>
        <div className="w-20 bg-gray-600 rounded h-1">
          <div className="w-2/3 bg-white h-1 rounded"></div>
        </div>
      </div>
    </div>
  );
};

export default Player;