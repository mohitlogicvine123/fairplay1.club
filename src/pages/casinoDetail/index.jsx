import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaHome } from "react-icons/fa";
import { useSelector } from "react-redux";

const CasinoDetail = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.userDetails);

  const [iframeSrc, setIframeSrc] = useState("");
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const launchURL = query.get("launchURL");

    if (launchURL) {
      setIframeSrc(decodeURIComponent(launchURL));
      return;
    }

    setIframeSrc("");
  }, []);

  return (
    <>
      <div className="bg-gradient-gold flex items-center justify-between sticky top-0 z-10">
        <div
          className="text-white pl-2 py-3 flex items-center gap-[6px] cursor-pointer"
          onClick={() => navigate("/casino")}
        >
          <FaHome className="text-[18px]" />
          <img src="/assets/img/logo.png" alt="logo" className="h-[22px]" />
        </div>
        <div className="flex items-center gap-[6px] pr-2">
          <img
            src="/assets/img/animoji.svg"
            alt="user"
            className="size-[25px]"
          />
          <div className="text-white text-[13px] font-semibold">
            {user?.userDetails?.username}
          </div>
        </div>
      </div>

      {iframeSrc ? (
        <iframe
          src={iframeSrc}
          title="casino-game"
          className="w-full h-[calc(100vh-60px)] border-none"
          allowFullScreen
        />
      ) : (
        <div className="flex flex-col items-center justify-center h-[calc(100vh-60px)] bg-black text-white">
          <h2 className="text-2xl font-bold mb-2">Game Not Available</h2>
          <button
            onClick={() => navigate("/casino")}
            className="mt-4 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded font-semibold"
          >
            Go Back
          </button>
        </div>
      )}
    </>
  );
};

export default CasinoDetail;
