import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { CiUser } from "react-icons/ci";
import { FaLock, FaSignOutAlt, FaUniversity } from "react-icons/fa";
import { GoQuestion } from "react-icons/go";
import { IoSettingsSharp } from "react-icons/io5";
import { PiGavelFill } from "react-icons/pi";

import { ROUTE_CONST } from "../../constants/routeConstants";
import { fetchUserDetails } from "../../store/slices/userDetails/userDetailSlice";
import { logoutUser } from "../../store/slices/authSlice/LoginSlice";
import { selectUserDetails } from "../../store/selectors/selectors";

import BonusRulesModal from "../bonusRules";
import ExposureModal from "../ExposureModal";
import useIsMobileView from "../../hooks/useIsMobile";

const ProfileDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showBonusModal, setShowBonusModal] = useState(false);
  const [expoModal, setExpoModal] = useState(false);

  const { isMobileView } = useIsMobileView();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userDetails = useSelector(selectUserDetails);

  const awaitingBonus = 129;

  useEffect(() => {
    dispatch(fetchUserDetails());
    const interval = setInterval(() => dispatch(fetchUserDetails()), 2000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    dispatch(logoutUser());
    setIsOpen(false);
    navigate("/dashboard");
  };

  const profileOptionsDesktop = [
    { title: "My Bet", url: ROUTE_CONST.BET_HISTORY, icon: <FaUniversity /> },
    {
      title: "Betting Profit & Loss",
      url: ROUTE_CONST.PROFIT_LOSS_REPORT,
      icon: <GoQuestion />,
    },
    {
      title: "Account Statement",
      url: ROUTE_CONST.ACCOUNT_STATEMENT,
      icon: <FaUniversity />,
    },
    {
      title: "Stake Settings",
      url: ROUTE_CONST.CHANGE_BTN_VALUE,
      icon: <IoSettingsSharp />,
    },
    {
      title: "Change Password",
      url: ROUTE_CONST.CHANGE_PASSWORD,
      icon: <FaLock />,
    },
  ];

  const profileOptionsMobile = [
    {
      title: "Account Statement",
      url: ROUTE_CONST.ACCOUNT_STATEMENT,
      icon: <FaUniversity />,
    },
    {
      title: "Settings",
      url: ROUTE_CONST.CHANGE_BTN_VALUE,
      icon: <IoSettingsSharp />,
    },
    {
      title: "Betting Profit & Loss",
      url: ROUTE_CONST.PROFIT_LOSS_REPORT,
      icon: <GoQuestion />,
    },
    {
      title: "Open Bets",
      url: ROUTE_CONST.BET_HISTORY,
      icon: <FaUniversity />,
    },
    {
      title: "Change Password",
      url: ROUTE_CONST.CHANGE_PASSWORD,
      icon: <FaLock />,
    },
  ];

  return (
    <>
      {/* Modals */}
      <ExposureModal open={expoModal} handleClose={() => setExpoModal(false)} />
      <BonusRulesModal
        open={showBonusModal}
        onClose={() => setShowBonusModal(false)}
      />

      {/* Profile Button */}
      <div className="flex items-center gap-2">
        <Link to="" className="text-[12px] rounded-full bg-theme1 text-white uppercase px-3 md:py-[9px] py-1.5 tracking-[1px]">
          Open Bets
        </Link>
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-1 border border-theme1 h-[36px] px-2.5 rounded-full"
        >
          <span className="text-white text-sm font-semibold">
            {userDetails?.balance?.toFixed(2) ?? "0.00"}
          </span>
          <span className="size-[18px] rounded-full bg-theme1 flex items-center justify-center">
            <CiUser className="text-[13px] text-white" />
          </span>
        </button>
      </div>

      {/* Overlay */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Side Drawer */}
      <div
        className={`
          fixed top-0 right-0 z-50 h-full w-[280px] bg-white shadow-xl
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Header */}
        <div className="p-3 border-b flex justify-between items-center">
          <span className="font-semibold text-sm">My Account</span>
          <button onClick={() => setIsOpen(false)} className="text-xl">
            ×
          </button>
        </div>

        {/* Wallet Info */}
        <div className="p-3 text-xs border-b space-y-1">
          <div className="flex justify-between">
            <span>Wallet Amount</span>
            <span className="font-semibold">
              {userDetails?.balance?.toFixed(2) ?? "0.00"}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Net Exposure</span>
            <span className="font-semibold">
              {Math.abs(userDetails?.exposure ?? 0).toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Bonus</span>
            <span className="font-semibold">
              {userDetails?.bounsBalance ?? 0}
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div className="p-3 border-b flex flex-col gap-2">
          <button className="rounded-full bg-gradient-gold text-white py-2 text-sm font-semibold">
            Refer and Earn
          </button>
          <button className="rounded-full border border-[#d4a52b] text-[#d4a52b] py-2 text-sm font-semibold">
            Awaiting Bonus {awaitingBonus}
          </button>
        </div>

        {/* Menu */}
        <ul className="text-sm divide-y">
          {(isMobileView ? profileOptionsMobile : profileOptionsDesktop).map(
            (item, index) => (
              <li key={index}>
                <Link
                  to={item.url}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 flex items-center gap-2 hover:bg-gray-100"
                >
                  {item.icon}
                  {item.title}
                </Link>
              </li>
            )
          )}

          <li>
            <button
              onClick={() => {
                setShowBonusModal(true);
                setIsOpen(false);
              }}
              className="w-full px-4 py-3 flex items-center gap-2 hover:bg-gray-100"
            >
              <PiGavelFill />
              Bonus Rules
            </button>
          </li>

          <li>
            <button
              onClick={handleLogout}
              className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-100 font-semibold"
            >
              Logout
              <FaSignOutAlt />
            </button>
          </li>
        </ul>
      </div>
    </>
  );
};

export default ProfileDropdown;
