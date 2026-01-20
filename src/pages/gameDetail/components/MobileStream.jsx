import React, { useState, useRef, memo } from "react";
import { Maximize, Minimize } from "lucide-react";
import { useSelector } from "react-redux";
import { selectEventVideo, selectIsInplay } from "../../../store/selectors/selectors";


const MobileStream = () => {
  const videoSrc = useSelector(selectEventVideo);
  const isInplay = useSelector(selectIsInplay);
  const [activeTab, setActiveTab] = useState('tv'); // 'match' | 'tv' | null
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = useRef(null);

  // 🔘 Toggle open/close tab
  const toggleTab = (tab) => {
    setActiveTab((prev) => (prev === tab ? null : tab));
  };

  // 🔘 Fullscreen toggle
  const handleFullscreen = () => {
    if (!isFullscreen) {
      videoRef.current?.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  };


  if(!isInplay || !videoSrc) return null;
  return (
    <div className="xl:w-full overflow-hidden">
      <div className="flex w-full rounded-t-xl overflow-hidden relative bg-[#7f7f7f] items-center justify-between px-4 py-1">
        <div
          className="flex items-center text-xs font-semibold uppercase justify-center relative z-10 text-white"
        >
          Live Stream
        </div>
        <div
          className="absolute left-0 top-0 h-full w-[45%] bg-gradient-to-r from-[#c89d3c] via-[#f4e6a4] to-[#c89d3c]"
          style={{ clipPath: "polygon(0 0, 100% 0, 75% 100%, 0% 100%)" }}
        ></div>
        <div
          onClick={() => toggleTab("tv")}
          className="flex items-center gap-1 justify-center text-white cursor-pointer transition-all duration-300 ">
          <img className="w-[20px] h-[20px]" src="assets/img/live.png" alt="" />
        </div>
      </div>
      <div
        className={`overflow-hidden transition-[max-height] duration-500 ease-in-out ${
          activeTab === "tv" ? "max-h-[247px]" : "max-h-0"
        }`}
      >
        <div className="relative w-full bg-[#141435]">
          <div ref={videoRef} className="relative w-full aspect-video">
            <iframe
              src={videoSrc}
              title="Live Stream"
              className="w-full h-full"
              frameBorder="0"
              allowFullScreen
            ></iframe>

            <button
              onClick={handleFullscreen}
              className="absolute bottom-2 right-2 bg-white rounded-full p-2 shadow-lg flex items-center justify-center"
            >
              {isFullscreen ? (
                <Minimize className="w-6 h-6 text-black" />
              ) : (
                <Maximize className="w-6 h-6 text-black" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(MobileStream);
