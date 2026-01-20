import { NavLink } from "react-router-dom";
import sportIcon from "/assets/img/headericon/live-cards.png"
import pEIcon from "/assets/img/headericon/cricket.png"
import inPlaIcon from "/assets/img/headericon/in-play.png"
import sportsBook from "/assets/img/headericon/sportsbook.png"

const BottomBar = () => {
  const menu = [
    { name: "Our Casino", icon:sportIcon, path: "/" },
    { name: "Popular Events", icon:pEIcon, path: "/" },
    { name: "InPlay", icon: inPlaIcon, path: "/" },
    { name: "Sportsbokk", icon: sportsBook, path: "/dashboard" },
  ];

  return (
    <div className="md:hidden grid grid-cols-4 fixed bottom-0 w-full z-[99] py-[5px] items-center justify-center bg-[linear-gradient(0deg,#111_50%,#323232)] border-t border-b border-t-[#4c4c4c] border-b-[#333]">

      {menu.map((item, index) => {

        return (
          <NavLink
            key={index}
            to={item.path}
            className="border-r flex items-center justify-center flex-col border-[#808080] text-center">
            {/* Icon */}
            <img src={item.icon} alt={item.name} className="w-[40px] h-[25px] object-contain" />

            <span className="text-[#fff9] text-[.6rem] mt-1.5 uppercase">{item.name}</span>
          </NavLink>
        );
      })}

    </div>
  );
};

export default BottomBar;
