import { createContext, useRef, useState, useEffect } from "react";
import { songsData } from "../assets/index.js";

export const PlayerContext = createContext();

const PlayerContextProvider = ({ children }) => {
  const audioRef = useRef();
  const seekBG = useRef();
  const seekBar = useRef();

  const [track, setTrack] = useState(songsData[0]);
  const [playerStatus, setPlayerStatus] = useState(false);
  const [time, setTime] = useState({
    currentTime: { second: "00", minute: "00" },
    totalTime: { second: "00", minute: "00" },
  });

  const play = () => { audioRef.current.play(); setPlayerStatus(true); };
  const pause = () => { audioRef.current.pause(); setPlayerStatus(false); };

  const playWithId = async (id) => {
    await setTrack(songsData[id]);
    await audioRef.current.play();
    setPlayerStatus(true);
  };

  const previous = async () => {
    if (track.id > 0) {
      await setTrack(songsData[track.id - 1]);
      await audioRef.current.play();
      setPlayerStatus(true);
    }
  };

  const next = async () => {
    if (track.id < songsData.length - 1) {
      await setTrack(songsData[track.id + 1]);
      await audioRef.current.play();
      setPlayerStatus(true);
    }
  };

  const seekSong = (e) => {
    audioRef.current.currentTime =
      (e.nativeEvent.offsetX / seekBG.current.offsetWidth) *
      audioRef.current.duration;
  };

  const onTimeUpdate = () => {
    if (audioRef.current.duration) {
      seekBar.current.style.width =
        Math.floor((audioRef.current.currentTime / audioRef.current.duration) * 100) + "%";
    }
    setTime({
      currentTime: {
        second: String(Math.floor(audioRef.current.currentTime % 60)).padStart(2, "0"),
        minute: String(Math.floor(audioRef.current.currentTime / 60)).padStart(2, "0"),
      },
      totalTime: {
        second: String(Math.floor(audioRef.current.duration % 60) || "00").padStart(2, "0"),
        minute: String(Math.floor(audioRef.current.duration / 60) || "00").padStart(2, "0"),
      },
    });
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.ontimeupdate = onTimeUpdate;
    }
  }, [audioRef]);

  const contextValue = {
    audioRef, seekBG, seekBar,
    track, setTrack,
    playerStatus, setPlayerStatus,
    time, setTime,
    play, pause, playWithId,
    previous, next, seekSong,
  };

  return (
    <PlayerContext.Provider value={contextValue}>
      {children}
      <audio ref={audioRef} src={track.file} preload="auto"></audio>
    </PlayerContext.Provider>
  );
};

export default PlayerContextProvider;