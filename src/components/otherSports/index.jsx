import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import { fetchSportsData } from "../../store/slices/otherSports/otherSports";
import { ROUTE_CONST } from "../../constants/routeConstants";
import AppLoading from "../ui/Loadings/AppLoading";
import { FaRegCirclePlay, FaTv } from "react-icons/fa6";
import { showToast } from "../../components/toast/customToast";
import { showAuthPopup } from "../../store/slices/authPopupSlice/authPopupSlice";
const FILTER_OPTIONS = ["Live", "Virtual", "Premium"];


const OtherSports = ({
  title,
  icon,
  isMobileView, 
  isAuthenticated,
  isAllowed=()=>{} 
}) => {
  const dispatch = useDispatch();
  const { sportId } = useParams();
  const { data, loading } = useSelector((state) => state.otherSports);
  const navigate = useNavigate()
  const [activeCountry, setActiveCountry] = useState(null);
  const [selectedFilters, setSelectedFilters] = useState([]);
  
  
  const FetchRacingEvents = useCallback((eventTypeId, countryCode='') => {
    const data = countryCode
    ? { eventTypeId, countryCode} 
    : { eventTypeId };

    dispatch(fetchSportsData(data)).then(res => {
      const newCountryCode = countryCode || res?.payload?.marketcountryCode?.[0] || '';
      setActiveCountry(newCountryCode);
    })   
  }, []);


  useEffect(() => {
    if (!sportId) return;
    FetchRacingEvents(sportId);
  }, [sportId, FetchRacingEvents]);


  const handleFilterToggle = useCallback((opt) => {
    setSelectedFilters((prev) =>
      prev.includes(opt) ? prev.filter((item) => item !== opt) : [...prev, opt]
    );
  }, []);
  
  
  if(loading) {
    return (
      <div className="h-[500px]">
        <AppLoading />
      </div>
    );
  }

  return (
    <div className="text-[#212529] w-full text-start mb-3 bg-[linear-gradient(90deg,#222 50%,#444)]">
      <div className="flex lg:rounded-t-[8px] overflow-hidden bg-black-grad md:hidden">
        <div className="lg:w-[50%] w-full flex items-center gap-2 px-2 py-1 pr-12 text-start justify-between text-[#303030] text-xs highlight-shape bg-gradient-gold">
          <div className="uppercase text-[13px] font-semibold text-white flex items-center gap-1">
            {isMobileView ? <FaRegCirclePlay /> : <img className="w-[20px] h-[20px]" src={icon} alt="" />}
            {title}
          </div>
          <ul className="live_virtual flex flex-wrap gap-0.5 mr-4">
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
                      relative inline-flex uppercase items-center justify-center px-2.5 py-[4px]
                      border rounded-full text-[12px] font-normal cursor-pointer
                      select-none whitespace-nowrap transition-all duration-200
                      ${isActive
                        ? "border-[#00ad6f] bg-[#00ad6f] text-white"
                        : "border-[#b88831] text-black bg-transparent"
                      }
                      before:content-['+']
                      before:mr-[2px]
                      before:transition-transform
                      before:duration-300
                      before:font-bold
                      before:text-[16px]
                      peer-checked:before:content-['✔']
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

        <div className="w-[50%] max-lg:hidden items-center flex ">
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

      <div>

        {/* Country Tabs */}
        <div className="flex gap-2 max-md:px-2">
          {Array.isArray(data?.marketcountryCode)?
            data?.marketcountryCode.map((c) => (
              <button
                key={c}
                onClick={() => FetchRacingEvents(sportId, c)}
                className={`md:px-4 px-5 md:py-2 py-[2px] md:text-xs max-md:skew-x-[338deg] md:rounded-t
                  ${activeCountry === c ? "md:bg-gradient-gold md:bg-theme0 bg-theme3 max-md:text-white" : "md:bg-[#f1f1f1] bg-[#DEDDDD]"}`}>
                <span className="max-md:skew-x-[202deg]">{c}</span>
              </button> 
            ))
          : null}
        </div>

        {/* Race List */}
        <div className="bg-white shadow rounded md:p-2">
          {Array.isArray(data?.data)?
            data?.data.map((item, idx) => (
              <div key={idx} className="border-b pb-2 hover:bg-[#f8f8f8] max-md:py-2 md:pl-1.5 last:border-b-none border-l-[4px] border-l-transparent hover:border-l-theme0">
                <div className="flex items-center text-sm gap-2 text-[#333] md:mb-1 mb-1.5">
                  <FaTv />
                  <span>{item._id} ({activeCountry})</span>
                </div>
                <div className="flex flex-wrap md:gap-2 gap-1.5">
                  {item.markets.map((m, i) => (
                    <div
                      key={i}
                      onClick={() => {
                        if(!isAuthenticated) {
                          dispatch(showAuthPopup({ type: 'login' }))
                        } else if(!isAllowed(sportId)) {
                          showToast.error('Event Blocked. Please Contact Upline');
                        } else {
                          navigate(`${ROUTE_CONST.GAME_DETAIL}/${sportId}/${m.marketId}`)
                        }
                      }}
                      className="md:bg-[#6d6c6c] bg-theme3 cursor-pointer text-white px-2 py-1 rounded text-xs"
                    >
                      {new Date(m.openDate).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  ))}
                </div>
              </div>
            ))
          : null}
        </div>
      </div>
    </div>
  );
};

export default OtherSports;
