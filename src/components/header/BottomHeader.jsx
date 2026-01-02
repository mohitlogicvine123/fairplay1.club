import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ROUTE_CONST } from "../../constants/routeConstants";

const eventTypeList = [
  { name: "Cricket", id: 4 },
  { name: "Football", id: 1 },
  { name: "Tennis", id: 2 },
  { name: "Horse Racing", id: 7 },
  { name: "Greyhound Racing", id: 4339 },
  { name: "Politics", id: 40 },
  { name: "Binary", id: 99990 },
  { name: "Kabaddi", id: 66 },
  { name: "Basketball", id: 15 },
  { name: "Baseball", id: 113 },
  { name: "Table Tennis", id: 8 },
  { name: "Volleyball", id: 18 },
  { name: "Ice Hockey", id: 19 },
  { name: "Rugby", id: 103 },
  { name: "Mixed Martial Arts", id: 3 },
  { name: "Darts", id: 115 },
  { name: "Futsal", id: 9 },
];
const sportTabs = [
  { name: "Inplay", key: "inplay", icon: "https://winbuzz.org/assets/img/icon/in-play.png", url: "dashboard" },
  { name: "Cricket", key: "cricket", icon: "assets/img/headericon/cricket.png", url: "all-sports/4" },
  { name: "Football", key: "football", icon: "assets/img/headericon/football.png", url: "all-sports/1" },
  { name: "Tennis", key: "tennis", icon: "assets/img/headericon/tennis.png", url: "all-sports/2" },
  { name: "Politics", key: "politics", icon: "assets/img/headericon/politics.png", url: "all-sports/40" },
  { name: "Casino", key: "casino", icon: "assets/img/headericon/casino.png", url: "/casino" },
  { name: "Sports book", key: "sportsbook", icon: "assets/img/headericon/sportsbook.png" },

  { name: "Horse Racing", key: "horse", icon: "assets/img/headericon/horse.png", url: "all-sports/7" },
  {
    name: "Greyhound Racing",
    key: "greyhound",
    icon: "assets/img/headericon/greyhound.png",
    url: "all-sports/4339",
  },

  { name: "Binary", key: "binary", icon: "assets/img/headericon/binary.png", url: "all-sports/990" },

  { name: "Kabaddi", key: "kabaddi", icon: "assets/img/headericon/kabaddi.png", url: "all-sports/66" },
  { name: "Basketball", key: "basketball", icon: "assets/img/headericon/basketball.png", url: "all-sports/15" },
  { name: "Baseball", key: "baseball", icon: "assets/img/headericon/baseball.png", url: "all-sports/113 " },
  {
    name: "Table Tennis",
    key: "tabletennis",
    icon: "assets/img/headericon/tabletennis.png",
    url: "all-sports/8",
  },
  {
    name: "Volleyball",
    key: "volleyball",
    icon: "assets/img/headericon/volleyball.png",
    url: "all-sports/18",
  },
  { name: "Ice Hockey", key: "iceHockey", icon: "assets/img/headericon/iceHockey.png", url: "all-sports/19 " },
  { name: "Rugby", key: "rugby", icon: "assets/img/headericon/rugby.png", url: "all-sports/103 " },
  { name: "Mixed Martial Arts", key: "mixedmartialarts", icon: "assets/img/headericon/mixedmartialarts.png", url: "all-sports/3 " },
  { name: "Darts", key: "darts", icon: "assets/img/headericon/darts.png", url: "all-sports/115 " },
  { name: "Futsal", key: "futsal", icon: "assets/img/headericon/futsal.png", url: "all-sports/9 " },
];

const BottomHeader = () => {
  const [activeTab, setActiveTab] = useState("Cricket"); // default active

  const links = [
    { title: "CRICKET", url: "all-sports/4" },
    { title: "FOOTBALL", url: "all-sports/1" },
    { title: "TENNIS", url: "all-sports/2" },
    { title: "POLITICS", url: "all-sports/40" },
    { title: "CASINO", url: "/casino" },
    { title: "SPORTS BOOK", url: "/dashboard" },
    { title: "HORSE RACING", url: "/all-sports/7" },
    { title: "GREYHOUND RACING", url: "all-sports/4339" },

    { title: "BINARY", url: "all-sports/990" },

    { title: "KABADDI", url: "all-sports/66" },
    { title: "BASKETBALL", url: "all-sports/15" },
    { title: "BASEBALL", url: "all-sports/113 " },
    { title: "TABLETENNIS", url: "all-sports/8" },
    { title: "VOLLEYBALL", url: "all-sports/18" },
    { title: "ICE HOCKEY", url: "all-sports/19 " },
    { title: "RUGBY", url: "all-sports/103 " },
    { title: "MIXED MARTIAL ARTS", url: "all-sports/3 " },
    { title: "DARTS", url: "all-sports/115 " },
    { title: "FUTSAL", url: "all-sports/9 " },
  ];

  return (
    <div className="w-full">
      {/* ⭐ TOP TAB BAR (button-based) */}
      <div className="w-full bg-white max-md:bg-[#DEDDDD] lg:hidden border-b h-45px] flex overflow-x-auto whitespace-nowrap ">
        {sportTabs.map((item) => (
          <NavLink
            to={item.url}
            key={item.key}
            onClick={() => setActiveTab(item.name)} // CLICK SET ACTIVE
            className={`
              flex flex-col items-center justify-center 
               px-2.5 py-1 font-medium border-r border-gray-300 text-center 
              ${activeTab === item.name
                ? "bg-gradient-gold text-black font-semibold"
                : "bg-[#e6e6e6] text-black"
              }
            `}
          >
            <img src={item.icon} alt={item.name} className="h-[18px]" />
            <span className="text-[11px] font-medium">{item.name}</span>
          </NavLink>
        ))}
      </div>

      {/* ⭐ Existing Old Bottom Links (no change) */}
      <div className="w-full lg:bg-[#202020] max-lg:hidden bg-[#DEDDDD] h-[40px] border-b-0 whitespace-nowrap overflow-x-auto">
        <div className="flex h-full lg:items-center lg:text-[13px] text-xs lg:font-bold whitespace-nowrap text-white">
          {links.map((item, index) => (
            <div
              key={item.title}
              className="flex items-center max-lg:border-r border-[#cccccc]"
            >
              <NavLink
                to={item.url}
                className={({ isActive }) =>
                  `px-4 lg:uppercase text-[12px] tracking-wide transition max-lg:text-black
                  ${isActive ? "text-[#fffa00]" : "text-white"}`
                }
              >
                {item.title}
              </NavLink>

              {index !== links.length - 1 && (
                <span className="text-[#c7a76a] text-[14px] px-2 max-lg:hidden">
                  •
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BottomHeader;
