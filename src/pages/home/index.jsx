import { useEffect, useState } from "react";
import HeroBanner from "../../components/heroBanner";
import HighLight from "../../components/highlight";
import CasinoGames from "../../components/casinoGames";
import BottomHeader from "../../components/header/BottomHeader";
import SidebarGame from "../../components/sidebarGame";
import CasinoCardHome from "../../components/casinoGames/CasinoCardHome";
import { Link, useNavigate } from "react-router";
import { BsFillSuitSpadeFill } from "react-icons/bs";
import NewLaunch from "../../components/newLaunch";
import HomeSlider from "../../components/homeSlider";
const Home = () => {
  const [visible, setVisible] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    setTimeout(() => setVisible(false), 100);
  }, []);
  const headerKeys = [
    {
      key: "1",
      img: "https://speedcdn.io/frontend_config/winbuzz/images/17627670321128629.webp",
    },
    { key: "2", img: "/assets/bannerImage/2.gif" },
    { key: "4", img: "/assets/bannerImage/4.gif" },
    { key: "5", img: "/assets/bannerImage/5.webp" },
    { key: "6", img: "/assets/bannerImage/6.webp" },
  ];

  const providerLinks = {
    1: { pName: "mac88", gameName: "lucky" },
    2: { pName: "spribe", gameName: "mines" },
    // "3": { pName: "colorpredict", gameName: "" },
    4: { pName: "mac88", gameName: "baccarat" },
    5: { pName: "ezugi", gameName: "roulette" },
    6: { pName: "ezugi", gameName: "blackjack" },
    // "7": { pName: "slots", gameName: "" },
    // "8": { pName: "cricket", gameName: "" }
  };
  const whatsappIcon ='/assets/img/whatsapp.svg'

  return (
    <>
      <div
        className={`transition-all lg:col-span-9 col-span-1 duration-[500ms] ease-in-out ${
          !visible ? "opacity-100" : "opacity-0 translate-y-1"
        }`}
      >
        <HomeSlider />
        <HeroBanner />
        <NewLaunch />
        <Link
          to=""
          className="py-2.5 zoom bg-gradient-light border border-white hover:border-theme1 transition-all w-full flex flex-col items-center justify-center mt-1"
        >
          <span className="text-xs zoominout text-[12px] uppercase font-bold text-white">
            If you do not have an account please contact
          </span>
          <img src={whatsappIcon} alt="whatsapp" className="h-[35px] zoominout mt-1" />
        </Link>
        <HighLight />
        <div className="lg:hidden">
          <div className="border rounded-[4px] overflow-hidden mt-4">
            <div className="text-sm px-1 py-1 text-white flex gap-1 items-center">
              <BsFillSuitSpadeFill className="text-green-600" />{" "}
              <span className="text-[16px] font-bold">Casino provider</span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-[9px] p-1">
              {headerKeys.map((item) => {
                const provider = providerLinks[item.key] || "";

                return (
                  <div
                    onClick={() => {
                      navigate(
                        `/casino?pName=${provider.pName}&gameName=${provider.gameName}`
                      );
                    }}
                    className="w-full h-[65px]"
                  >
                    {" "}
                    {/* small fixed height like image 1 */}
                    <img
                      src={item.img}
                      alt={item.key}
                      className="w-full h-full object-cover rounded-[6px]"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="hidden md:block">
        <CasinoCardHome />
      </div>
    </>
  );
};

export default Home;
