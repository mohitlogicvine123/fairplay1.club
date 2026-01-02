import React from "react";
import { Link, useNavigate } from "react-router";

const HeroBanner = () => {
  const navigate= useNavigate()

 const headerKeys = [
    { key: "1", img: "https://speedcdn.io/frontend_config/winbuzz/images/17627599335921170.gif" },
    { key: "2", img: "/assets/bannerImage/2.gif" },
    { key: "3", img: "/assets/bannerImage/3.gif" },
    { key: "4", img: "/assets/bannerImage/4.gif" },
    { key: "5", img: "/assets/bannerImage/5.webp" },
    { key: "6", img: "/assets/bannerImage/6.webp" },
    { key: "7", img: "/assets/bannerImage/7.webp" },
    { key: "7", img: "/assets/bannerImage/8.webp" },

  ];


const providerLinks = {
    "1": { pName: "spribe", gameName: "aviator" },
  "2": { pName: "mac88", gameName: "lucky" },
  "3": { pName: "spribe", gameName: "mines" },
  "4": { pName: "mac88", gameName: "baccarat" },
  "5": { pName: "ezugi", gameName: "roulette" },
  "6": { pName: "ezugi", gameName: "blackjack" },
   "7": { pName: "ezugi", gameName: "teenpatti" },
};
 
  return (
    <div className="w-full md:mt-2.5 grid md:grid-cols-4 max-md:grid-rows-[auto_auto] max-md:overflow-x-auto max-md:grid-flow-col md:gap-1 gap-[1px] max-lg:p-0.5">
     {headerKeys.map((item) => {
      const provider = providerLinks[item.key] || "";

      return (
       
          <div onClick={() => {
            navigate(
              `/casino?pName=${provider.pName}&gameName=${provider.gameName}`
            );
          }}
            className="
              bg-white
              border border-gray-300
              rounded-md
              md:p-[3px]
              shadow-sm
              overflow-hidden
              max-md:w-[154px]
            "
          >
            <img
              src={item.img}
              alt={item.key}
              className="w-full h-[80px]"
            />
          </div>
    
         );
    })}
    </div>
  );
};

export default HeroBanner;
