import { Link } from "react-router-dom";
import BottomHeader from "./BottomHeader";
import HeaderSearch from "./HeaderSearch";
import ProfileDropdown from "../profileDropdown/ProfileDropdown";
import { useEffect, useState } from "react";
import { IoMenu } from "react-icons/io5";
import RulesModal from "../../pages/rules/RulesModal";
import MobileSidebar from "../mobileSidebar";
import { useDispatch, useSelector } from "react-redux";
import { api } from "../../services/axiosInstance";
import { showAuthPopup } from "../../store/slices/authPopupSlice/authPopupSlice";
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
      <header>
        <div
          className="header relative py-[5px] overflow-hidden max-lg:hidden w-full bg-[#202020] 
            px-2 flex xl:items-center max-xl:flex-col xl:h-[27px]"
        >
          <marquee
            behavior=""
            scrollamount="8"
            direction=""
            className="text-white max-xl:font-bold xl:bottom-0 bottom-[9px] right-0 xl:text-[12px] text-[8px] "
          >
            {marqueeMessage}
          </marquee>
        </div>

        <div
          className=" header relative lg:py-1 py-2 w-full lg:bg-gradient-gold bg-black md:px-4 px-2 flex xl:items-center max-xl:flex-col xl:h-[90px]"
        >
          <div className="w-full flex justify-between items-center mb-2">
            <div className="flex items-center gap-1">
              <button onClick={() => setShowSidebar(true)} className="text-white text-[23px] xl:hidden mt-2" to="/home">
                <IoMenu />
              </button>
              <Link aria-label="99exch" to="/dashboard" className="flex items-center">
                <img
                  loading="lazy"
                  src="assets/img/logo.png"
                  className="inline-block xl:w-[149px] w-[120px]"
                  alt="Logo"
                />
              </Link>
            </div>
            <div className="flex  lg:items-center items-end gap-1">
              {isAuthenticated && (

                <div className="hidden md:flex gap-2 items-center">
                  {/* Deposit */}
                  <Link
                    className="flex items-center gap-2 bg-[#0a7b00] hover:bg-[#086600] text-white 
               font-semibold px-3 py-1.5 rounded-[4px] text-[14px]"
                    to={'/wallet/deposit'}
                  >
                    <img src={DepositIcon} className="w-[25px]" />
                    DEPOSIT
                  </Link>

                  {/* Withdraw */}
                  <Link
                    className="flex items-center gap-2 bg-[#ff0000] hover:bg-[#cc0000] text-white 
               font-semibold px-2 py-1.5 rounded-[4px] text-[14px]"
                    to={'/wallet/withdraw'}
                  >
                    <img src={WithdrawIcon} className="w-[25px]" />
                    WITHDRAW
                  </Link>
                </div>
              )}


              <div className="flex justify-center text-center items-center gap-2 text-white">
                <div
                  className="border border-white rounded-full px-[17px] py-[5px] 
             transition-all duration-700 ease-in-out 
             hidden sm:flex items-center gap-2 cursor-pointer
             hover:bg-white"
                >
                  <button
                    type="button"
                    onClick={() => setShowRules(true)}
                    className="btn-open-rules uppercase font-semibold text-[15px] text-black"
                  >
                    Rules
                  </button>
                </div>

                <HeaderSearch />
              </div>
              {!isAuthenticated && (
                <>
                  <button onClick={() => {dispatch(showAuthPopup({ type: 'login' }))}} className="lg:px-6 px-3 lg:py-1 py-1.5 lg:border border-white text-white lg:rounded-full rounded hover:text-theme0 font-bold transition-all duration-700 ease-in-out lg:hover:bg-white hover:bg-[#008000] max-lg:bg-[#b88831] max-lg:text-sm"
                  >
                    LOGIN
                  </button>
                  <Link
                    to="/register"
                    className="lg:px-6 px-3 lg:py-1 py-1.5 lg:border border-white lg:text-white text-theme0 lg:rounded-full rounded hover:text-white font-bold transition-all duration-700 ease-in-out lg:hover:bg-white hover:bg-[#008000] max-lg:bg-white max-lg:text-sm"
                  >
                    REGISTER
                  </Link>
                </>
              )}

              {isAuthenticated && <ProfileDropdown />}


            </div>
          </div>
          {isAuthenticated &&
            <div className=" h-[10px]  md:hidden w-full">
              <marquee
                scrollamount="4"
                className="text-white text-[12px] font-semibold"
              >
                🏏 𝐓𝐇𝐄 𝐀𝐒𝐇𝐄𝐒 𝐒𝐏𝐄𝐂𝐈𝐀𝐋 𝐄𝐕𝐄𝐍𝐓 𝐁𝐄𝐓𝐒 𝐒𝐓𝐀𝐑𝐓𝐄𝐃🏆𝐖𝐁𝐁𝐋 𝟐𝟎𝟐𝟓🏆𝐒𝐏𝐄𝐂𝐈𝐀𝐋 𝐅𝐀𝐍𝐂𝐘 & 𝐂𝐔𝐏 𝐖𝐈𝐍𝐍𝐄𝐑 𝐁𝐄𝐓𝐒 𝐒𝐓𝐀𝐑𝐓𝐄𝐃🏏𝐏𝐋𝐀𝐘 𝐓𝐇𝐄 𝐆𝐄𝐍𝐈𝐄 𝐂𝐎𝐌𝐁𝐎 𝐒𝐏𝐄𝐂𝐈𝐀𝐋 𝐁𝐄𝐓 𝐈𝐍 𝐎𝐔𝐑 𝐄𝐗𝐂𝐇𝐀𝐍𝐆𝐄 𝐀𝐍𝐃 𝐌𝐔𝐋𝐓𝐈𝐏𝐋𝐘 𝐘𝐎𝐔𝐑 𝐖𝐈𝐍𝐍𝐈𝐍𝐆𝐒 ,𝐎𝐔𝐑 𝐄𝐗𝐂𝐋𝐔𝐒𝐈𝐕𝐄 𝐏𝐑𝐄𝐌𝐈𝐔𝐌 𝐌𝐀𝐑𝐊𝐄𝐓 𝐅𝐎𝐑 (𝐒𝐑𝐋) 𝐈𝐒 𝐍𝐎𝐖 𝐒𝐓𝐀𝐑𝐓𝐄𝐃 🏏 𝐃𝐑𝐄𝐀𝐌 𝐁𝐈𝐆 𝐖𝐈𝐍 𝐁𝐈𝐆 🏆
              </marquee>
            </div>
          }
        </div>

        <BottomHeader />
        {isAuthenticated&& (
          <div className=" md:hidden w-full flex gap-0 items-center justify-center">
            {/* Deposit */}
            <Link
              className=" w-full flex items-center justify-center gap-2 h-[35px] bg-[#006400] hover:bg-[#086600] text-white 
                              font-semibold px-4 py-2 text-[12px]"
              to={'/wallet/deposit'}
            >
              <img src={DepositIcon} className="w-[25px]" />
              DEPOSIT
            </Link>

            {/* Withdraw */}
            <Link
              className="w-full flex items-center justify-center gap-2 h-[35px] bg-red-800 hover:bg-[#cc0000] text-white 
                              font-semibold px-4 py-2 text-[12px]"
              to={'/wallet/withdraw'}
            >
              <img src={WithdrawIcon} className="w-[25px]" />
              WITHDRAW
            </Link>
          </div>
        )}

      </header>
      
      {showRules && <RulesModal onClose={() => setShowRules(false)} />}
      <MobileSidebar open={showSidebar} onClose={() => setShowSidebar(false)} />
    </>
  );
};

export default Header;
