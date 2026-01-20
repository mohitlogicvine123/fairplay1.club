import { useCallback, useMemo, useState } from "react";
import { FaPlay, FaTv } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { ROUTE_CONST } from "../../constants/routeConstants";
import { CiStar } from "react-icons/ci";
import { FaRegCirclePlay } from "react-icons/fa6";
import { showToast } from "../../components/toast/customToast";
import { useDispatch } from "react-redux";
import { showAuthPopup } from "../../store/slices/authPopupSlice/authPopupSlice";
import useIsMobileView from "../../hooks/useIsMobile";
const FILTER_OPTIONS = ["Live", "Virtual", "Premium"];
const RUNNERS_ORDER = [0, 1, 2];

const iconMap = {
  4: "assets/playgames/4-1.png",
  1: "assets/playgames/footbal.png",
  2: "assets/playgames/tennis.png",
};

const SportBox = ({
  title,
  icon,
  gameData,
  isAuthenticated,
  isAllowed = () => {},
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [selectedFilters, setSelectedFilters] = useState([]);

  const filteredGameData = useMemo(() => {
    let filtered = [...gameData];
    if (selectedFilters.includes("Live")) {
      filtered = filtered.filter((i) => i.inPlay === true);
    }
    if (selectedFilters.includes("Virtual")) {
      filtered = filtered.filter(
        (i) => i.marketTypeStatus == 1 || i.marketTypeStatus == 2
      );
    }
    if (selectedFilters.includes("Premium")) {
      filtered = filtered.filter((i) => i.tv_status === true);
    }
    return filtered;
  }, [gameData, selectedFilters]);

  const handleFilterToggle = useCallback((opt) => {
    setSelectedFilters((prev) =>
      prev.includes(opt) ? prev.filter((item) => item !== opt) : [...prev, opt]
    );
  }, []);

  const { isMobileView } = useIsMobileView();
  return (
    <div className="text-[#212529] w-full text-start md:mb-3 lg:rounded-[14px] overflow-hidden bg-[linear-gradient(90deg,#222_50%,#444)]">
      <div className="flex overflow-hidden">
        <div className="lg:w-[66.66666667%] w-full flex items-center gap-2 pl-2 py-1 text-start justify-between text-[#303030] text-xs bg-theme1">
          <div className="uppercase text-[13px] text-white flex items-center gap-1">
            {isMobileView ? (
              <FaRegCirclePlay />
            ) : (
              <img className="w-[20px] h-[20px]" src={icon} alt="" />
            )}
            {title}
          </div>
          <ul className="live_virtual flex flex-wrap gap-0.5">
            {FILTER_OPTIONS.map((opt, i) => {
              const isActive = selectedFilters.includes(opt);

              return (
                <li key={i}>
                  <input
                    type="checkbox"
                    id={`filter-${title}-${i}`}
                    checked={isActive}
                    onChange={() => handleFilterToggle(opt)}
                    className="hidden peer"
                  />
                  <label
                    htmlFor={`filter-${title}-${i}`}
                    className={`
                      relative inline-flex uppercase items-center justify-center px-2.5 py-1.5
                      border rounded-full text-[12px] font-normal cursor-pointer
                      select-none whitespace-nowrap transition-all duration-200
                      ${
                        isActive
                          ? "border-[#00ad6f] bg-[#00ad6f] text-white"
                          : "border-white text-white bg-transparent"
                      }
                      before:content-['+']
                      before:mr-[2px]
                      before:transition-transform
                      before:duration-300
                      before:font-bold
                      before:text-[16px]
                      peer-checked:before:content-['✓']
                      peer-checked:before:rotate-[360deg]
                    `}
                  >
                    {opt}
                  </label>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="w-[33.33333333%] max-lg:hidden items-center flex px-2">
          <div className="w-[33.33%] text-center py-1.5 font-semibold text-white text-[10px]">
            1
          </div>
          <div className="w-[33.33%] text-center py-1.5 font-semibold text-white text-[10px]">
            X
          </div>
          <div className="w-[33.33%] text-center py-1.5 font-semibold text-white text-[10px]">
            2
          </div>
        </div>
      </div>

      <div className="">
        {filteredGameData.length > 0 &&
          filteredGameData.map((item) => (
            <div
              key={item._id}
              className="grid grid-cols-3 relative bg-[#f8f9fa] border-t border-[#e0e0e0] py-1"
            >
              <div className="inplayrow w-[4px] h-full absolute left-0 top-0"></div>
              {/* LEFT SIDE */}
              <div className="pl-4">
                <div className="hidden">
                  {" "}
                  <img
                    className="w-[20px] h-[20px]"
                    src={iconMap[item.eventTypeId]}
                    alt=""
                  />
                </div>
                <div className="flex lg:flex-col justify-start">
                  {!isMobileView && (
                    <div className="text-[#FF0000] text-nowrap text-[9.6px] max-lg:hidden">
                      {new Date(item.event.openDate).toLocaleString()}
                    </div>
                  )}
                  <div
                    className="lg:font-semibold text-[#333] lg:text-[10px] text-[11px] cursor-pointer max-lg:font-bold hover:text-black"
                    onClick={() => {
                      if (!isAuthenticated) {
                        console.log("Not Auth");
                        dispatch(showAuthPopup({ type: "login" }));
                      } else if (
                        !isAllowed(item?.eventTypeId) ||
                        item.marketTypeStatus == 1 ||
                        item.marketTypeStatus == 2
                      ) {
                        showToast.error(
                          "Event Blocked. Please Contact Upline"
                        );
                      } else {
                        navigate(
                          `${ROUTE_CONST.GAME_DETAIL}/${item.eventTypeId}/${item.eventId}`
                        );
                      }
                    }}
                  >
                    {item.event.name}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                {isMobileView && (
                  <div className="text-[#FF0000] text-nowrap ml-2 font-bold text-[9.6px] lg:hidden">
                    {new Date(item.event.openDate).toLocaleString()}
                  </div>
                )}
                <div className="flex items-center justify-end lg:w-[210px] w-[120px] gap-2">
                  {item.inPlay && (
                    <FaPlay className="text-[#4caf50] text-xs" />
                  )}
                  {item.tv_status && (
                    <div className="flex items-center justify-center italic font-bold uppercase">
                      <FaTv className="text-[18px] text-[#4caf50]" />
                    </div>
                  )}
                  {item.fancy && (
                    <div className="text-[11px] text-[#4caf50] font-medium">
                      F
                    </div>
                  )}
                  {item.bm && (
                    <div className="text-[11px] text-[#4caf50] font-medium">
                      BM
                    </div>
                  )}
                </div>
              </div>
              <div className="flex gap-1 items-center px-3.5">
                <CiStar className="lg:hidden text-gray-300 text-xl" />
                {RUNNERS_ORDER.map((index) => {
                  const m = item.market[index];
                  const isDiabled =
                    index == 1 && !m?.ex?.availableToBack?.price;

                  return (
                    <div
                      key={index}
                      className="flex justify-center gap-1 w-[33.33%]"
                    >
                      {/* Back */}
                      <div
                        className={`flex-col w-[50%] text-[12px] text-[#333] cursor-pointer lg:h-[35px] h-[23px] max-lg:font-bold lg:rounded-[0.4rem] bg-[#a5d9fe] font-semibold flex items-center justify-center ${
                          isDiabled
                            ? "opacity-50 pointer-events-none"
                            : ""
                        }`}
                      >
                        {m?.ex?.availableToBack?.price || "-"}
                        <span className="text-[9px] hidden md:flex">
                          {m?.ex?.availableToBack?.size || "-"}
                        </span>
                      </div>

                      {/* Lay */}
                      <div
                        className={`flex-col w-[50%] text-[12px] text-[#333] cursor-pointer lg:h-[35px] h-[23px] max-lg:font-bold lg:rounded-[0.4rem] bg-[#f8d0ce] font-semibold flex items-center justify-center ${
                          isDiabled
                            ? "opacity-50 pointer-events-none"
                            : ""
                        }`}
                      >
                        {m?.ex?.availableToLay?.price || "-"}
                        <span className="text-[9px] hidden md:flex">
                          {m?.ex?.availableToLay?.size || "-"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        {isMobileView && filteredGameData.length === 0 && (
          <div className="text-center text-gray-500 py-3 text-sm w-full">
            No real-time records found
          </div>
        )}
      </div>
    </div>
  );
};

export default SportBox;
