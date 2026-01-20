import { Link } from "react-router-dom";
import BottomHeader from "./BottomHeader";
import HeaderSearch from "./HeaderSearch";
import ProfileDropdown from "../profileDropdown/ProfileDropdown";
import { useEffect, useState } from "react";
import { IoMenu, IoReload } from "react-icons/io5";
import RulesModal from "../../pages/rules/RulesModal";
import MobileSidebar from "../mobileSidebar";
import { useDispatch, useSelector } from "react-redux";
import { api } from "../../services/axiosInstance";
import { showAuthPopup } from "../../store/slices/authPopupSlice/authPopupSlice";
import { FaFileLines } from "react-icons/fa6";
import { FaList } from "react-icons/fa";
const DepositIcon = '/assets/img/deposit_icon.svg';
const WithdrawIcon = '/assets/img/withdraw_icon.svg';
const site_url = import.meta.env.VITE_SITE_URL;


const Header = () => {
  const isAuthenticated = useSelector(state => !!state.user.token);
  const [showSidebar, setShowSidebar] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const dispatch = useDispatch();
  const [marqueeMessage, setMarqueeMessage] = useState("");


  useEffect(() => {

    const getMarqueeMessage = async () => {
      try {

        const response = await api.post("getMessagesAPI", {
          site_url: site_url
        });


        setMarqueeMessage(response.data || "🏏 𝐓𝐇𝐄 𝐀𝐒𝐇𝐄𝐒 𝐒𝐏𝐄𝐂𝐈𝐀𝐋 𝐄𝐕𝐄𝐍𝐓 𝐁𝐄𝐓𝐒 𝐒𝐓𝐀𝐑𝐓𝐄𝐃🏆𝐖𝐁𝐁𝐋 𝟐𝟎𝟐𝟓🏆𝐒𝐏𝐄𝐂𝐈𝐀𝐋 𝐅𝐀𝐍𝐂𝐘 & 𝐂𝐔𝐏 𝐖𝐈𝐍𝐍𝐄𝐑 𝐁𝐄𝐓𝐒 𝐒𝐓𝐀𝐑𝐓𝐄𝐃🏏𝐏𝐋𝐀𝐘 𝐓𝐇𝐄 𝐆𝐄𝐍𝐈𝐄 𝐂𝐎𝐌𝐁𝐎 𝐒𝐏𝐄𝐂𝐈𝐀𝐋 𝐁𝐄𝐓 𝐈𝐍 𝐎𝐔𝐑 𝐄𝐗𝐂𝐇𝐀𝐍𝐆𝐄 𝐀𝐍𝐃 𝐌𝐔𝐋𝐓𝐈𝐏𝐋𝐘 𝐘𝐎𝐔𝐑 𝐖𝐈𝐍𝐍𝐈𝐍𝐆𝐒 ,𝐎𝐔𝐑 𝐄𝐗𝐂𝐋𝐔𝐒𝐈𝐕𝐄 𝐏𝐑𝐄𝐌𝐈𝐔𝐌 𝐌𝐀𝐑𝐊𝐄𝐓 𝐅𝐎𝐑 (𝐒𝐑𝐋) 𝐈𝐒 𝐍𝐎𝐖 𝐒𝐓𝐀𝐑𝐓𝐄𝐃 🏏 𝐃𝐑𝐄𝐀𝐌 𝐁𝐈𝐆 𝐖𝐈𝐍 𝐁𝐈𝐆 🏆");

      } catch (error) {
        console.error("Error fetching marquee messages:", error);
      }
    };

    getMarqueeMessage();
    const interval = setInterval(getMarqueeMessage, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <header className="xl:fixed top-0 z-10 w-full">
        <div
          className="header relative py-[5px] overflow-hidden w-full bg-theme1 
            px-2 flex xl:items-center max-xl:flex-col xl:h-[27px]"
        >
          <marquee
            behavior=""
            scrollamount="8"
            direction=""
            className="text-white xl:bottom-0 bottom-[9px] right-0 xl:text-[12px] text-[10px] "
          >
            {marqueeMessage}
          </marquee>
        </div>

        <div className="bg-[#000] md:h-[55px] py-0.5 xl:pl-[42px] max-md:px-1 flex items-center">
          <div className="w-full flex justify-between items-center">
            <div className="flex items-center md:gap-7 gap-1">
              <button onClick={() => setShowSidebar(true)} className="text-white text-[20px] xl:hidden " to="/home">
                <IoMenu />
              </button>
              <Link aria-label="99exch" to="/dashboard" className="flex items-center">
                <img
                  loading="lazy"
                  src="assets/img/logo.png"
                  className="inline-block xl:w-[130px] w-[115px]"
                  alt="Logo"
                />
              </Link>
              <div className="md:flex hidden items-center gap-2.5">
                <button className="size-[32px] bg-theme1 rounded-full text-white flex items-center justify-center"><FaFileLines /></button>
                <button className="size-[32px] bg-theme1 rounded-full text-white flex items-center justify-center"><IoReload /></button>
              </div>
            </div>
            <div className="flex items-center gap-1">


              <div className="flex justify-center text-center items-center gap-2 text-white">
                {isAuthenticated && <button className="size-[26px] bg-theme1 rounded-full text-white md:hidden flex items-center justify-center"><FaList className="text-[12px]" /></button>}
                <HeaderSearch />
              </div>
              {!isAuthenticated && (
                <>
                  <button onClick={() => {dispatch(showAuthPopup({ type: 'login' }))}} className="text-[12px] rounded-full bg-theme1 text-white uppercase px-3 md:py-[9px] py-1.5 max-md:tracking-[1px]"
                  >
                    LOGIN
                  </button>
                  <Link
                    to="/register"
                    className="text-[12px] rounded-full bg-theme2 text-white uppercase px-3 md:py-[9px] py-1.5 max-md:tracking-[1px]"
                  >
                    REGISTER
                  </Link>
                </>
              )}

              {isAuthenticated && <ProfileDropdown />}


            </div>
          </div>
        </div>

        <BottomHeader />

      </header>
      
      {showRules && <RulesModal onClose={() => setShowRules(false)} />}
      <MobileSidebar open={showSidebar} onClose={() => setShowSidebar(false)} />
    </>
  );
};

export default Header;
