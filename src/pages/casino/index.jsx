import React, { useState, useMemo, useEffect } from "react";
import {
  FaSearch,
} from "react-icons/fa";

import CasinoCard from "../../components/casinocard";
import SidebarGame from "../../components/sidebarGame";
import { fetchCasinoGames } from "../../store/slices/casino/casinoSlice";
import { useDispatch, useSelector } from "react-redux";
  import { useLocation } from "react-router-dom";
const CasinoGameIcon = '/assets/img/casinogame_icon.png';

const mainTabs = [
  "MAC88",
  "EVOLUTION",
  "EZUGI",
  "TURBO GAMES",
  "VIVO",
  "EVOPLAY",
  "SPRIBE",
  "JILI",
  "BETGAMES",

];
const allowedGameKeywords = [
  "poker",
  "fruit race",
  "fruitrace",
  "wheel bet",
  "wheelbet",
  "joker bet",
  "jokerbet"
];





const Casino = () => {

const location = useLocation();
  const [activeMainTab, setActiveMainTab] = useState("MAC88");
  const [activeSubTab, setActiveSubTab] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const dispatch = useDispatch()
  const categoryImages = {
    "TEENPATTI": "/assets/img/casinoicon/teenpatti.webp",
    "OTHERS": "/assets/img/casinoicon/dragon-tiger.webp",
    "POKER": "/assets/img/casinoicon/poker.webp",
    "BACCARAT": "/assets/img/casinoicon/baccarat.webp",
    "DRAGON TIGER": "/assets/img/casinoicon/dragon-tiger.webp",
    "32 CARDS": "/assets/img/casinoicon/32cards.webp",
    "ANDAR BAHAR": "/assets/img/casinoicon/andarbahar.webp",
    "LUCKY 32": "/assets/img/casinoicon/lucky7.webp",
    "CRICKETWAR": "/assets/img/casinoicon/cricketwar.webp"
  };


  useEffect(() => {
    if (activeMainTab === "MAC88") return;

    dispatch(fetchCasinoGames(activeMainTab));

}, [activeMainTab]);


useEffect(() => {
  const url = new URL(window.location.href);
  const pName = url.searchParams.get("pName");
  const gameName = url.searchParams.get("gameName");

  if (pName) {
    const tabLabel = pName.toUpperCase();
    if (mainTabs.includes(tabLabel)) {
      setActiveMainTab(tabLabel);
    }
  }

  if (gameName) {
    setActiveSubTab(gameName.toUpperCase().replace(/-/g, " "));
  }

}, [location.search]);  // 🔥 Listen for URL parameter changes

  const { mac88Games, providerGames } = useSelector(state => state.casino);
  console.log('====================================');
  console.log(providerGames, "cxxzz");
  console.log('====================================');
  const detectCategory = (name) => {
    const n = name.toLowerCase();

    if (n.includes("dragon") || n.includes("dt")) return "DRAGON TIGER";
    if (n.includes("teen") || n.includes("teenpatti")) return "TEENPATTI";
    if (n.includes("bac")) return "BACCARAT";
    if (n.includes("poker")) return "POKER";
    if (n.includes("32")) return "32 CARDS";
    if (n.includes("andar")) return "ANDAR BAHAR";
    if (n.includes("crash")) return "CRASH";
    if (n.includes("aviato")) return "AVIATOR";
      if (n.includes("low")) return "HI LOW";
    
    if (n.includes("mines")) return "MINES";
    if (n.includes("sicbo")) return "SICBO";
    if (n.includes("lucky")) return "LUCKY 32";
    if (n.includes("roule")) return "ROULETTE";
    if (n.includes("blackja")) return "BLACKJACK";
    if (n.includes("cricket")) return "CRICKETWAR ";


    return "OTHERS";
  };

  const selectedGames =
    activeMainTab === "MAC88"
      ? mac88Games
      : providerGames[activeMainTab] || [];

  const filteredGames = selectedGames
  .filter(g => {
    const matchSearch = g.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchSub =
      activeSubTab === null ||
      detectCategory(g.name) === activeSubTab;

    return matchSearch && matchSub;

  });
  console.log(filteredGames, "sd1122222");

  const generateSubTabs = () => {
    const source =
      activeMainTab === "MAC88"
        ? mac88Games
        : providerGames[activeMainTab] || [];

    const categories = {};

    source.forEach((game) => {
      const category = detectCategory(game.name);

      if (!categories[category]) {
        categories[category] = {
          label: category,
          key: category,
          image: categoryImages[category] || categoryImages["OTHERS"],
        };
      }
    });

    return Object.values(categories);
  };



  const dynamicSubTabs = generateSubTabs();




  useEffect(() => {
    if (dynamicSubTabs.length > 0) {
      setActiveSubTab(dynamicSubTabs[0].key);
    }
  }, [activeMainTab, dynamicSubTabs.length]);


  return (
    <div className="flex items-start gap-2 mt-1">
      <div className="flex-1 bg-white min-w-0">
        <div className="flex mb-[2px] justify-between items-center bg-black text-white md:p-1 max-md:pl-2">
          <div className="font-bold flex items-center gap-1 text-[15px]">
            {/* <img src={CasinoGameIcon} alt="casino" className="h-4" /> */}
            CASINO
          </div>

          <div className="flex items-center bg-white rounded-[3px] overflow-hidden">
            <input
              type="text"
              placeholder="Search Game..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-2 py-1 text-black outline-none w-[180px] text-xs"
            />
            <button className="bg-[#bb1919] px-2 py-2 flex items-center justify-center">
              <FaSearch className="text-white text-sm" />
            </button>
          </div>
        </div>
        <div className="flex overflow-x-auto md:gap-[5px] text-black max-md:bg-[#DEDDDD] md:text-[13px] text-xs border-b border-white">
          {mainTabs.map((tab) => (
            <button
              key={tab}
            onClick={() => {
  // 1️⃣ Update main tab
  setActiveMainTab(tab);
  const pName = tab.toLowerCase().replace(/\s+/g, "");
  const url = new URL(window.location.href);
  url.searchParams.set("pName", pName);
  window.history.pushState({}, "", url);
}}

              className={`md:px-3 px-2.5 md:py-1 py-3 whitespace-nowrap md:border md:rounded-[5px] max-md:border-r max-md:border-gray-400 max-md:font-bold hover:bg-gradient-gold hover:text-white border-gray-200 transition-colors duration-150 ${activeMainTab === tab
                  ? "bg-gradient-gold md:text-white"
                  : ""
                }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className="flex overflow-x-auto border-y md:border-white border-theme0 max-md:bg-[#DEDDDD] md:mt-2 md:gap-1.5">
          {dynamicSubTabs.map((tab) => {
            const active = activeSubTab === tab.key;
            return (
              <button
                key={tab.label}
              onClick={() => {
  setActiveSubTab(tab.key);

  const gameName = tab.key.toLowerCase().replace(/\s+/g, "");

  const url = new URL(window.location.href);
  url.searchParams.set("gameName", gameName);
  window.history.pushState({}, "", url);
}}

                className={`flex items-center flex-col justify-center px-2 py-1 whitespace-nowrap md:rounded-[4px] hover:bg-gradient-gold hover:text-white md:text-[13px] text-xs md:border max-md:border-r md:border-gray-200 border-theme0 max-md:font-semibold transition-colors duration-150 ${
                  active
                    ? "bg-gradient-gold md:text-white"
                    : ""
                  }`}
              >
                <img src={tab.image} className="h-[30px] md:hidden" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-[2px] mt-[2px]">
          {filteredGames.length ? (
            filteredGames.map((game) => (
              <CasinoCard
                key={game.id}
                title={game.name}
                gameId={game.id}
                eventName={game.eventName}
                image={game.img_1}
                provider={activeMainTab}
              />

            ))
          ) : (
            <div className="col-span-full text-center text-gray-600 py-10">
              No games found.
            </div>
          )}
        </div>
      </div>

      <div className="hidden md:block w-[280px] flex-shrink-0">
        <SidebarGame />
      </div>

    </div>
  );
};

export default Casino;
