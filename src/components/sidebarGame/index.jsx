import React from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { CASINO_URL } from "../../services/axiosInstance";


  const headerKeys = [
    { key: "1", img: "https://speedcdn.io/frontend_config/winbuzz/images/17627670321128629.webp" },
    { key: "2", img: "/assets/bannerImage/2.gif" },
    { key: "4", img: "/assets/bannerImage/4.gif" },
    { key: "5", img: "/assets/bannerImage/5.webp" },
    { key: "6", img: "/assets/bannerImage/6.webp" },
  ];
  
 
const SidebarGame = () => {
  const navigate = useNavigate();

  const { mac88Games } = useSelector((state) => state.casino);

  const sidebarGames = mac88Games.filter((game) => {
    const name = game.name.toLowerCase();
    return (
      name.includes("1 day") ||
          name.includes("andar baharr") ||
      name.includes("amar akbar anthonyy") ||
      name.includes("lucky 7 - a")
    );
  });
  console.log('====================================');
  console.log(sidebarGames,"ad11xxx");
  console.log('====================================');

 const handleClick = (game) => {
  const authToken = localStorage.getItem("authToken");
  const launchURL = `${CASINO_URL}/${game.eventName}/?host_id=diamond222&token=${authToken}`;

  const encodedLaunch = encodeURIComponent(launchURL);

  navigate(
    `/casino-detail?launchURL=${encodedLaunch}&pName=mac88&gameName=${game.name
      .toLowerCase()
      .replace(/\s+/g, "-")}`
  );
};
const providerLinks = {
  "1": { pName: "mac88", gameName: "lucky" },
  "2": { pName: "spribe", gameName: "mines" },
  // "3": { pName: "colorpredict", gameName: "" },
  "4": { pName: "mac88", gameName: "baccarat" },
  "5": { pName: "ezugi", gameName: "roulette" },
  "6": { pName: "ezugi", gameName: "blackjack" },
  // "7": { pName: "slots", gameName: "" },
  // "8": { pName: "cricket", gameName: "" }
};

  return (
    <div>
      <div className="border rounded-[4px] overflow-hidden">
        <div className="text-sm p-1.5 bg-gradient-gold font-bold text-white">
          Play Games
        </div>

        <div className="h-[390px] overflow-y-auto pt-10">
          {sidebarGames.map((game) => (
            <div
              key={game.id}
              className="mb-1 cursor-pointer"
              onClick={() => handleClick(game)}
            >
              <img
                src={game.img_2}
                alt={game.name}
                className="w-full h-[176px] object-cover"
              />
            </div>
          ))}
        </div>
      </div>
         <div className="border rounded-[4px] overflow-hidden mt-4">
            <div className="text-sm p-1.5 bg-gradient-gold text-white">
              Play Games
            </div>
            <div className="h-[260px] overflow-y-auto grid grid-cols-2 gap-[1px]">
              {headerKeys.map((item) => {
                const provider = providerLinks[item.key] || "";

                return (
                  <div key={item.key} className="flex h-[80px] cursor-pointer group relative"
                  >
                    <div className="size-full">
                      <img
                        src={item.img}
                        alt={item.key}
                        className="w-full h-full object-cover group-hover:opacity-25 transition-all ease-in-out duration-300"
                      />
                    </div>
                    <button onClick={() => {
                      navigate(
                        `/casino?pName=${provider.pName}&gameName=${provider.gameName}`
                      );
                    }} className="absolute opacity-0 transition-all ease-in-out duration-300 group-hover:opacity-100 bg-[#ffb80c] top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] uppercase text-xs px-6 py-[5px] rounded text-nowrap font-bold">
                      Play Now
                    </button>
                  </div>
                );
              })}
            </div>
        </div>

    </div>
  );
};

export default SidebarGame;
