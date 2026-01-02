// MobileSidebar.jsx
import { Link } from "react-router-dom";
import { IoClose } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { showAuthPopup } from "../../store/slices/authPopupSlice/authPopupSlice";

const menuItems = [
  { name: "Multi Market", key:"Multi Market",icon: "assets/sportlist/free-chart-icon.png", url: "/multi-market" },
  { name: "Cricket", key: "cricket", icon: "assets/sportlist/cricket.svg", url: "/all-sports/4" },
  { name: "Football", key: "football", icon: "assets/sportlist/football.svg", url: "/all-sports/1" },
  { name: "Tennis", key: "tennis", icon: "assets/sportlist/tennis.svg", url: "/all-sports/2" },
  { name: "Politics", key: "politics", icon: "assets/sportlist/politics.svg", url: "/all-sports/40" },
  { name: "Mac 88 Casino",    key: "mac-casino",    icon: "🎰", url: "/mac-casino/MAC88/150000" },
  { name: "Casino", key: "casino", icon: "assets/sportlist/casino.svg", url: "/casino" },
  // { name: "Sports book", key: "sportsbook", icon: "assets/sportlist/sportsbook.svg", url: "/sports-book" },

  { name: "Horse Racing", key: "horse", icon: "assets/sportlist/horseracing.svg", url: "/all-sports/7" },
  { name: "Greyhound Racing", key: "greyhound", icon: "assets/sportlist/greyhound.svg", url: "/all-sports/4339" },

  { name: "Binary", key: "binary", icon: "assets/sportlist/binary.svg", url: "/all-sports/99990" },
  { name: "Kabaddi", key: "kabaddi", icon: "assets/sportlist/kabaddi.svg", url: "/all-sports/66" },
  { name: "Basketball", key: "basketball", icon: "assets/sportlist/basketball.svg", url: "/all-sports/15" },
  { name: "Table Tennis", key: "table-tennis", icon: "assets/sportlist/tabletennis.svg", url: "/all-sports/8" },
  { name: "Volleyball", key: "volleyball", icon: "assets/sportlist/darts.svg", url: "/all-sports/18" },
  { name: "Mixed Martial Arts", key: "mixed-martial-arts", icon: "assets/sportlist/mixedmartial.svg", url: "/all-sports/3" },
];



const MobileSidebar = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(state => !!state.user.token);


  return (
    <>
      {/* dark overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* sliding panel */}
      <div
        className={`fixed top-0 left-0 z-50 h-full w-3/5 flex flex-col max-w-xs bg-[#b88831] text-white 
        transform transition-transform duration-300 lg:hidden
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* header inside drawer */}
        <div className="flex items-center justify-center px-4 py-3 ">
          <img
            src="assets/img/logo.png"
            alt="logo"
            className="h-10 border-b"
          />
          <button onClick={onClose} className="text-2xl absolute left-0">
            <IoClose />
          </button>
        </div>

        {/* menu list */}
        <nav className="overflow-y-auto h-full">
          {menuItems.map((item) => (
            <Link
              key={item.key}
              to={isAuthenticated? item.url : item?.name !== 'Mac 88 Casino'? item.url : '#'}
              onClick={() => {
                if(!isAuthenticated && item?.name == 'Mac 88 Casino') {
                  dispatch(showAuthPopup({ type: 'login' }));
                }
                onClose();
              }}
              className="flex items-center gap-2 px-4 py-2.5 text-[12px] border-b border-gray-200/10 hover:bg-black/10"
            >
              <span className="bg-[#ffffff26] rounded-full p-[5px] size-[20px]">

                <img className="size-full" src={typeof item.icon === "string" ? item.icon : item.icon} alt={item.name} />
              </span>
              <span className="text-white text-[12px]">{item.name}</span>
            </Link>
          ))}
  
        </nav>
      </div>
    </>
  );
};

export default MobileSidebar;
