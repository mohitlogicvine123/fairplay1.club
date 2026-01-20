import { useState } from "react";
import { NavLink } from "react-router-dom";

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
  {
    name: "Inplay",
    key: "inplay",
    icon: "/assets/img/headericon/in-play.png",
    url: "dashboard",
  },
  {
    name: "Cricket",
    key: "cricket",
    icon: "assets/img/headericon/cricket.png",
    url: "all-sports/4",
  },
  {
    name: "Football",
    key: "football",
    icon: "assets/img/headericon/football.png",
    url: "all-sports/1",
  },
  {
    name: "Tennis",
    key: "tennis",
    icon: "assets/img/headericon/tennis.png",
    url: "all-sports/2",
  },
  {
    name: "Politics",
    key: "politics",
    icon: "assets/img/headericon/politics.png",
    url: "all-sports/40",
  },
  {
    name: "Casino",
    key: "casino",
    icon: "assets/img/headericon/casino.png",
    url: "/casino",
  },
  {
    name: "Sports book",
    key: "sportsbook",
    icon: "assets/img/headericon/sportsbook.png",
  },

  {
    name: "Horse Racing",
    key: "horse",
    icon: "assets/img/headericon/horse.png",
    url: "all-sports/7",
  },
  {
    name: "Greyhound Racing",
    key: "greyhound",
    icon: "assets/img/headericon/greyhound.png",
    url: "all-sports/4339",
  },

  {
    name: "Binary",
    key: "binary",
    icon: "assets/img/headericon/binary.png",
    url: "all-sports/990",
  },

  {
    name: "Kabaddi",
    key: "kabaddi",
    icon: "assets/img/headericon/kabaddi.png",
    url: "all-sports/66",
  },
  {
    name: "Basketball",
    key: "basketball",
    icon: "assets/img/headericon/basketball.png",
    url: "all-sports/15",
  },
  {
    name: "Baseball",
    key: "baseball",
    icon: "assets/img/headericon/baseball.png",
    url: "all-sports/113 ",
  },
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
  {
    name: "Ice Hockey",
    key: "iceHockey",
    icon: "assets/img/headericon/iceHockey.png",
    url: "all-sports/19 ",
  },
  {
    name: "Rugby",
    key: "rugby",
    icon: "assets/img/headericon/rugby.png",
    url: "all-sports/103 ",
  },
  {
    name: "Mixed Martial Arts",
    key: "mixedmartialarts",
    icon: "assets/img/headericon/mixedmartialarts.png",
    url: "all-sports/3 ",
  },
  {
    name: "Darts",
    key: "darts",
    icon: "assets/img/headericon/darts.png",
    url: "all-sports/115 ",
  },
  {
    name: "Futsal",
    key: "futsal",
    icon: "assets/img/headericon/futsal.png",
    url: "all-sports/9 ",
  },
];

const BottomHeader = () => {
  const [activeTab, setActiveTab] = useState("Cricket"); // default active

  const links = [
    {
      title: "INPLAY",
      url: "all-sports/4",
      img: "/assets/img/headericon/in-play.png",
    },
    {
      title: "CRICKET",
      url: "all-sports/4",
      img: "/assets/img/headericon/cricket.png",
    },
    {
      title: "FOOTBALL",
      url: "all-sports/1",
      img: "/assets/img/headericon/football.png",
    },
    {
      title: "TENNIS",
      url: "all-sports/2",
      img: "/assets/img/headericon/tennis.png",
    },
    {
      title: "CASINO",
      url: "/casino",
      img: "/assets/img/headericon/casino.png",
    },
    {
      title: "SPORTSBOOK",
      url: "/dashboard",
      img: "/assets/img/headericon/sportsbook.png",
    },
    {
      title: "HORSE RACING",
      url: "/all-sports/7",
      img: "/assets/img/headericon/horse.png",
    },
    {
      title: "GREYHOUND RACING",
      url: "all-sports/4339",
      img: "/assets/img/headericon/greyhound.png",
    },
    {
      title: "POLITICS",
      url: "all-sports/40",
      img: "/assets/img/headericon/politics.png",
    },
    {
      title: "BINARY",
      url: "all-sports/990",
      img: "/assets/img/headericon/binary.png",
    },

    {
      title: "KABADDI",
      url: "all-sports/66",
      img: "/assets/img/headericon/kabaddi.png",
    },
    {
      title: "BASKETBALL",
      url: "all-sports/15",
      img: "/assets/img/headericon/basketball.png",
    },
    {
      title: "BASEBALL",
      url: "all-sports/113 ",
      img: "/assets/img/headericon/baseball.png",
    },
    {
      title: "TABLETENNIS",
      url: "all-sports/8",
      img: "/assets/img/headericon/tabletennis.png",
    },
    {
      title: "VOLLEYBALL",
      url: "all-sports/18",
      img: "/assets/img/headericon/volleyball.png",
    },
    {
      title: "ICE HOCKEY",
      url: "all-sports/19 ",
      img: "/assets/img/headericon/iceHockey.png",
    },
    {
      title: "RUGBY",
      url: "all-sports/103 ",
      img: "/assets/img/headericon/rugby.png",
    },
    {
      title: "MIXED MARTIAL ARTS",
      url: "all-sports/3 ",
      img: "/assets/img/headericon/mixedmartialarts.png",
    },
    {
      title: "DARTS",
      url: "all-sports/115 ",
      img: "/assets/img/headericon/darts.png",
    },
    {
      title: "FUTSAL",
      url: "all-sports/9 ",
      img: "/assets/img/headericon/futsal.png",
    },
  ];

  return (
    <div className="w-full">
      <div className="lg:hidden mx-auto w-[95%]">
        <div className="w-full bg-[#3d3d3d] flex overflow-x-auto whitespace-nowrap rounded-[14px] py-[6px]">
          {sportTabs.map((item) => (
            <NavLink
              to={item.url}
              key={item.key}
              onClick={() => setActiveTab(item.name)} // CLICK SET ACTIVE
              className={`
                flex flex-col items-center justify-center 
                px-[19px] py-[1px] font-medium border-r transition-all ease-in-out duration-300 uppercase border-[#666] text-center 
                ${
                  activeTab === item.name
                    ? "text-theme1 text-[12px] scale-105"
                    : "text-[#ffffff99] text-[11px]"
                }
              `}
            >
              <img src={item.icon} alt={item.name} className="h-[18px]" />
              <span className="font-medium block mt-0.5">{item.name}</span>
            </NavLink>
          ))}
        </div>
      </div>

      {/* ⭐ Existing Old Bottom Links (no change) */}
      <div
        className="w-full lg:flex hidden items-center gap-2 bg-gradient-light bg-[#212121] py-1.5 px-1
        overflow-x-auto whitespace-nowrap border-y border-b-[#333] border-t-[#4c4c4c]"
      >
        {links.map((item, index) => (
          <NavLink
            key={index}
            to={item.url}
            className={({ isActive }) =>
              `flex items-center gap-0.5 px-0.5 py-1.5 rounded-full
            text-[11px] font-semibold tracking-wide
            min-w-max border transition-all duration-700
            ${
          isActive
            ? "text-theme1 border-theme1 shadow-[0_8px_26px_-23px_#ffffffbf_inset] scale-105"
            : "text-[#ffffff99] border-transparent hover:text-theme1 hover:border-theme1 hover:shadow-[0_8px_26px_-23px_#ffffffbf_inset] hover:scale-105 "
        }`
            }
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-5 shrink-0"
            />

            <span className="leading-none">{item.title}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default BottomHeader;
