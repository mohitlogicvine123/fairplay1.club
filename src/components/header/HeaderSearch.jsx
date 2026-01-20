import React, { useState } from "react";
import { FaArrowLeft, FaSearchPlus } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ROUTE_CONST } from "../../constants/routeConstants";

const HeaderSearch = () => {
  const [query, setQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [openDrawer, setOpenDrawer] = useState(false);

  const navigate = useNavigate();

  const homeSports = useSelector((state) => state.homeSports) || {};
const cricket = (homeSports[4] || []).flat();
const football = (homeSports[1] || []).flat();
const tennis = (homeSports[2] || []).flat();

const getEventName = (m) => {
  if (!m) return "";
  if (m.event?.name) return m.event.name;
  if (Array.isArray(m.event) && m.event[0]?.name) return m.event[0].name;
  return "";
};

const allMatches = [
  ...cricket.map((m) => ({
    sport: "Cricket",
    name: getEventName(m),
    eventId: m.eventId,
    eventTypeId: m.eventTypeId,
  })),
  ...football.map((m) => ({
    sport: "Football",
    name: getEventName(m),
    eventId: m.eventId,
    eventTypeId: m.eventTypeId,
  })),
  ...tennis.map((m) => ({
    sport: "Tennis",
    name: getEventName(m),
    eventId: m.eventId,
    eventTypeId: m.eventTypeId,
  })),
];


  const highlightText = (text, keyword) => {
    if (!keyword) return text;
    const regex = new RegExp(`(${keyword})`, "gi");
    return text.replace(regex, "<strong>$1</strong>");
  };

 const filteredResults = allMatches.filter(
  (match) =>
    match.name &&
    match.name.toLowerCase().includes(query.toLowerCase())
);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    setShowResults(value.trim().length > 0);
  };

  const handleSelect = (match) => {
    navigate(`${ROUTE_CONST.GAME_DETAIL}/${match.eventTypeId}/${match.eventId}`);
    setShowResults(false);
    setOpenDrawer(false);
    setQuery("");
  };

  return (
    <>
      <div className="relative max-md:hidden lg:flex">
        <div className="xl:flex hidden items-center relative">
          <div className="flex items-center gap-2 bg-[#ffffff29] border border-[#01297033] rounded-[3px] w-[264px] px-2 py-[6px] h-[34px]">
            <IoSearch className="text-white text-[22px]" />
            <input
              type="text"
              value={query}
              onChange={handleInputChange}
              placeholder="Search for a Sport, Game or Team"
              className="bg-transparent text-white outline-none text-sm w-full placeholder:text-opacity-75 placeholder:text-sm"
            />
          </div>

          {/* DESKTOP RESULTS */}
          {showResults && (
            <div className="absolute top-[38px] left-0 bg-[#333] shadow-[0_8px_10px_-5px_rgb(0_0_0_/_20%),0_16px_24px_2px_rgb(0_0_0_/_14%),0_6px_30px_5px_rgb(0_0_0_/_12%)] border-l border-theme1 
              w-auto max-h-[200px] overflow-y-auto z-20">

              {filteredResults.length > 0 ? (
                filteredResults.map((match, i) => (
                  <div
                    key={i}
                    className="p-2.5 border-b hover:bg-theme1 border-[#404040] cursor-pointer text-start"
                    onClick={() => handleSelect(match)}
                  >
                    <div
                      className="text-white text-[13px] text-nowrap"
                      dangerouslySetInnerHTML={{
                        __html: highlightText(match.name || "", query),
                      }}
                    ></div>
                  </div>
                ))
              ) : (
                <div className="text-center py-2 px-10 w-[264px] text-gray-500 text-sm">
                  No matches found
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* MOBILE SEARCH ICON */}
      <button
        className="lg:hidden size-[26px] bg-theme1 rounded-full flex items-center justify-center"
        onClick={() => setOpenDrawer(true)}
      >
        <IoSearch className="text-white" />
      </button>

      {/* MOBILE SEARCH DRAWER */}
      {openDrawer && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-60 z-[999]"
            onClick={() => setOpenDrawer(false)}
          ></div>

          <div
            className={`fixed top-0 left-0 w-full bg-white z-[1000] 
               shadow-md transition-all duration-300 ease-in-out
                ${openDrawer ? "translate-y-0" : "-translate-y-full"}`}
          >
            <div className="flex items-center gap-2 bg-gradient-gold px-3 h-[61px]">
              <FaArrowLeft
                className="cursor-pointer text-white"
                onClick={() => setOpenDrawer(false)}
              />
              <input
                type="text"
                value={query}
                onChange={handleInputChange}
                placeholder="Search Events"
                className="bg-transparent text-center text-black outline-none text-xs w-full"
              />
              <IoSearch className="text-white text-[20px]" />
            </div>

            {/* MOBILE RESULTS */}
            <div className="max-h-[300px] overflow-y-auto">
              {showResults ? (
                filteredResults.length > 0 ? (
                  filteredResults.map((match, i) => (
                    <div
                      key={i}
                      className="p-3.5 border-b cursor-pointer hover:bg-gray-100"
                      onClick={() => handleSelect(match)}
                    >
                      <div
                        className="text-black text-xs text-start"
                        dangerouslySetInnerHTML={{
                          __html: highlightText(match.name || "", query),
                        }}
                      ></div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-2 text-gray-500 text-sm">
                    No matches found
                  </div>
                )
              ) : (
                <div className="text-gray-500 text-center py-2 text-xs">
                  Type to search…
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default HeaderSearch;
