import { NavLink } from "react-router-dom";
import sportIcon from "../../../public/assets/img/football.png"
import inPlaIcon from "../../../public/assets/img/in-play.png"
import casinoIcon from "../../../public/assets/img/gameicon.png"
import homeIcon from "../../../public/assets/img/home.png"
import megaphoneIcon from "../../../public/assets/img/megaphone.png"
import { ROUTE_CONST } from "../../services/routeConstants";

const BottomBar = () => {
  const menu = [
    { name: "Sports Book", icon:sportIcon, path: "/" },
    { name: "In Play", icon: inPlaIcon, path: "/" },
    { name: "Home", icon: homeIcon, path: "/dashboard" },
    { name:"" },
    { name: "Casino", icon: casinoIcon, path: "/casino" },
    { name: "Popular", icon: megaphoneIcon, path: ROUTE_CONST.POPULAR_EVENT },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full z-10 md:hidden">
      <div className="relative w-full h-[50px] bg-black grid grid-cols-5 items-center rounded-t-[25px]">
        <div className="absolute top-[-32px] left-1/2 -translate-x-1/2 w-[70px] h-[70px] bg-black rounded-full border-[4px] border-white z-20"></div>

        {menu.map((item, index) => {
          const isCenter = item.name === "Home";

          return (
            <NavLink
              key={index}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 text-[12px] font-medium transition-all ${
                  isCenter
                    ? "absolute top-[-11px] left-1/2 -translate-x-1/2 z-30"
                    : "text-white opacity-90"
                }`
              }
            >
              {/* Icon */}
             <img src={item.icon} alt={item.name} className="h-[18px]" />

              {/* Label below (except Home) */}
              {item.name !== "Home" && (
                <p className="leading-none text-[12px] font-medium">{item.name}</p>
              )}
            </NavLink>
          );
        })}

      </div>
    </div>
  );
};

export default BottomBar;
