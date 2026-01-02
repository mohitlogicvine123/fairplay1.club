import { useState, useEffect, useRef } from "react";
import { RiArrowDownSLine } from "react-icons/ri";
import { ROUTE_CONST } from "../../constants/routeConstants";
import { Link, useNavigate } from "react-router-dom";
import { FaCaretDown, FaLock, FaSignOutAlt, FaUniversity } from "react-icons/fa";
import BonusRulesModal from "../bonusRules";
import { FaUser } from "react-icons/fa6";
import { fetchUserDetails } from "../../store/slices/userDetails/userDetailSlice";
import { useDispatch, useSelector } from "react-redux";
import { GoQuestion } from "react-icons/go";
import { PiGavelFill } from "react-icons/pi";
import { IoSettingsSharp } from "react-icons/io5";
import { logoutUser } from "../../store/slices/authSlice/LoginSlice";
import { selectUserDetails } from "../../store/selectors/selectors";
import ExposureModal from "../ExposureModal";
import useIsMobileView from "../../hooks/useIsMobile";

const ProfileDropdown = () => {
  const [hideBalance, setHideBalance] = useState(false);
  const [hideExp, setHideExp] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [expoModal, setExpoModal] = useState(false);
  const { isMobileView } = useIsMobileView();
  const [showBonusModal, setShowBonusModal] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userDetails = useSelector(selectUserDetails);



  useEffect(() => {
    dispatch(fetchUserDetails());
    const interval = setInterval(() => dispatch(fetchUserDetails()), 2000);
    return () => clearInterval(interval);
  }, []);
  const awaitingBonus = 129;

  const profileOptionsDesktop = [
    { title: "My Bet", url: ROUTE_CONST.BET_HISTORY, icon: <FaUniversity /> },
    { title: "Betting Profit & Loss", url: ROUTE_CONST.PROFIT_LOSS_REPORT, icon: <GoQuestion /> },
    { title: "Account Statement", url: ROUTE_CONST.ACCOUNT_STATEMENT, icon: <FaUniversity /> },
    { title: "Market Analysis", url: ROUTE_CONST.MARKET_ANALYSIS },
    { title: "Stake Settings", url: ROUTE_CONST.CHANGE_BTN_VALUE, icon: <IoSettingsSharp /> },
    { title: "Change Password", url: ROUTE_CONST.CHANGE_PASSWORD, icon: <FaLock /> },
  ];
  
  const profileOptionsMobile = [
    { title: "Account Statement", url: ROUTE_CONST.ACCOUNT_STATEMENT, icon: <FaUniversity /> },
    { title: "Settings", url: ROUTE_CONST.CHANGE_BTN_VALUE, icon: <IoSettingsSharp /> },
    { title: "Betting Profit & Loss", url: ROUTE_CONST.PROFIT_LOSS_REPORT, icon: <GoQuestion /> },
    { title: "Open Bets", url: ROUTE_CONST.BET_HISTORY, icon: <FaUniversity /> },
    { title: "Unsettled Bets", url: ROUTE_CONST.BET_HISTORY, icon: <FaUniversity /> },
    { title: "Change Password", url: ROUTE_CONST.CHANGE_PASSWORD, icon: <FaLock /> },
  ];

  
  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/dashboard");
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!dropdownRef.current?.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <ExposureModal 
        open={expoModal}
        handleClose={()=>{ setExpoModal(false); }}
      />

      <div className="flex items-center gap-2 xl:gap-2" ref={dropdownRef}>
        <div className="text-white flex flex-col cursor-pointer">
          <span className="md:hidden text-[12px] flex justify-center items-center text-white font-extrabold">
            {userDetails?.username ?? "john"}
          </span>

          <div className="flex flex-col bg-[#b88831] md:border justify-center rounded-full md:px-3 px-4 md:py-[3px] py-[5px] md:leading-[18px] leading-[15px]"  onClick={() => {
            if (isMobileView) setExpoModal(true);
          }}>
            {!hideBalance && (
              <div className="md:text-[13px] text-[12px] font-semibold text-white">
                Bal: {userDetails?.balance?.toFixed(2) ?? "0.00"}
              </div>
            )}
            {!hideExp && (
              <div className="md:text-[13px] text-[12px] font-semibold text-[#00ff42]">
                Exp: {Math.abs(userDetails?.exposure)?.toFixed(2) ?? "0.00"}
              </div>
            )}
          </div>
        </div>

        {/* DESKTOP DROPDOWN ⚡ */}
        <div
          className={`flex items-center gap-1 cursor-pointer relative ${!isMobileView ? "group" : ""}`}
          onClick={() => setIsOpen(prev => !prev)}
        >
          <div className="hidden md:flex items-center text-white font-normal text-[14px]">
            {userDetails?.username ?? "john"}
            <FaCaretDown className="ml-1" />
          </div>
          <div className="md:hidden flex items-center justify-center bg-[#b88831] text-white rounded-md px-2 mt-4 h-[35px]">
            <FaUser className="text-lg" />
          </div>

          {/* Dropdown Menu */}
          <div className={`absolute right-0 top-full max-md:mt-4 z-[51] m-0 text-base text-gray-900 
              transition-all duration-200 ease-in-out
             ${isOpen
  ? "opacity-100 pointer-events-auto"
  : "opacity-0 pointer-events-none"
}
}`}
        >
          <div className="bg-white border border-gray-300 md:rounded-md shadow-md w-[180px] overflow-hidden">
            <div className="md:p-3 p-1.5 border-b text-xs">
              <div className="flex justify-between mb-1">
                <div className="leading-tight">
                  <div>Wallet Amount</div>
                  <div className="text-[10px] text-gray-500">
                    (Inclusive bonus)
                  </div>
                </div>
                <div className="font-semibold text-black text-[13px]">
                  {userDetails?.balance.toFixed(2) ?? 0}
                </div>
              </div>

              <div className="flex justify-between mb-1">
                <div>Net Exposure</div>
                <div className="font-semibold text-black text-[13px]">
                  {Math.abs(userDetails?.exposure).toFixed(2) ?? 0}
                </div>
              </div>

              <div className="flex justify-between mb-1">
                <div>Bonus</div>
                <div className="font-semibold text-black text-sm">{userDetails?.bounsBalance ?? 0}</div>
              </div>

              <div className="flex justify-between">
                <div className="leading-tight">
                  <div>Available</div>
                  <div>Withdrawal</div>
                </div>
                <div className="font-semibold text-black text-sm">0.00</div>
              </div>
            </div>

            {/* gold buttons */}
            <div className="px-2 py-1 border-b flex flex-col gap-2">
              <button className="w-full rounded-full bg-gradient-gold text-white md:text-sm text-xs font-semibold py-1.5">
                Reffer and Earn
              </button>
              <button className="w-full rounded-full border border-[#d4a52b] text-[#d4a52b] md:text-sm text-xs font-semibold py-1.5 bg-white">
                Awaiting Bonus {awaitingBonus}
              </button>
            </div>

            {/* menu list */}
            <ul className="md:text-[13px] text-xs divide-y divide-gray-200">
             {(isMobileView ? profileOptionsMobile : profileOptionsDesktop).map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.url}
                    className="px-3 flex items-center gap-1.5 md:py-2 py-2.5 hover:bg-gray-50"
                  >
                    <span className="md:hidden text-[11px]">{item.icon}</span>
                    {item.title}
                  </Link>
                </li>
              ))}

              <li>
                <button
                  type="button"
                  onClick={() => {
                    setShowBonusModal(true);
                    e.stopPropagation();  
                    setIsOpen(false);
                  }}
                  className="px-3 flex items-center gap-1.5 md:py-2 py-2.5 hover:bg-gray-50"
                >
                  <span className="md:hidden text-[11px]"><PiGavelFill /></span>
                  Bonus Rules
                </button>
              </li>
              <li>
                <button
                  onClick={handleLogout}
                  className="flex items-center max-md:text-xs justify-between w-full px-3 py-2 md:font-semibold text-sm hover:bg-gray-50"
                >
                  <span className="md:uppercase">Logout</span>
                  <FaSignOutAlt />
                </button>
              </li>
            </ul>
          </div>
        </div>

          <BonusRulesModal open={showBonusModal} onClose={() => setShowBonusModal(false)} />
        </div>
      </div>
    </>
  );
};

export default ProfileDropdown;
