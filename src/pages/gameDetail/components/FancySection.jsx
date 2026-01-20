import React, { useState } from "react";
import { CiStar } from "react-icons/ci";
import PlaceBet from "../../../components/placeBet/PlaceBet";
const tabs = [
  "ALL",
  "SESSIONS",
  "W/P MARKET",
  "ODD/EVEN",
  "XTRA MARKET",
  "METER",
  "KHADDA",
  "OVER BY OVER",
];

const FancySection = ({ fancyData,
  setBetData,
  betData,
  onCancel,
  showPlaceBet,
  activeSelectionId,
  setActiveSelectionId,
  min,
  max,
  userDetails,
  betDelays,
  matchedBets
}) => {
  const [activeTab, setActiveTab] = useState("ALL");
  console.log('====================================');
  console.log(activeSelectionId, "sd222222");
  console.log('====================================');
  const parseSelection = (item) => {
    const full = item.selectionId; // "739194399-Total 1st Over..."
    const parts = full.split("-");

    return {
      id: parts[0],                      // "739194399"
      name: parts.slice(1).join("-"),   // "Total 1st Over Runs Of Ashes(1st Inn)"
    };
  };

  const normalizeBets = (bets = []) =>
    bets.map(b => ({
      ...b,
      type: (b.type || b.betType || "").toString(),
      stake: Number(b.stake ?? b.amount ?? 0),
      rate: Number(b.rate ?? b.userRate ?? b.odds ?? 0),
      runnerId: b.runnerId ?? b.selectionId ?? b.runnerId,
      marketId: b.marketId ?? b.marketId,
      selectionName: b.selectionName ?? b.selectionName ?? b.runnerName ?? b.selectionId
    }));

  const normalizedOpenBets = normalizeBets(matchedBets || []);

  const exposureForItem = (item) => {
    const priceYES = String(item.yes.price);
    const priceNO = String(item.no.price);

    const openBets = normalizedOpenBets.filter(b =>
      b.marketId === item.raw.marketId &&
      (
        b.selectionName === priceYES ||
        b.selectionName === priceNO
      )
    );

    if (!openBets.length) return { current: 0, projected: null };

    let realExposure = openBets.reduce((acc, b) => {
      const isBack = b.betType?.toLowerCase() === "back";

      if (isBack) {
        return acc + b.stake;       // BACK exposure
      } else {
        return acc - b.stake;       // LAY exposure
      }
    }, 0);

    return { current: realExposure, projected: null };
  };




  const backOrder = [2, 1, 0];
  const layOrder = [0, 1, 2];


  const filteredData =
    activeTab === "ALL"
      ? fancyData
      : fancyData.filter((d) => d.category === activeTab);

  return (
    <div className="mt-2 shadow-md rounded-lg overflow-hidden bg-white">

      <div className="flex gap-3 max-md:px-1.5">
        <button className="px-6 py-2 rounded-md max-md:w-full font-bold text-[13px] w-[120px] h-[29px] flex justify-center items-center bg-[linear-gradient(180deg,_#ffcc2e_0%,_#ffbd14_100%)] ">
          FANCY
        </button>
        <button className="px-6 py-2 rounded-md max-md:w-full justify-center max-md:text-theme3 font-semibold text-[13px] w-[125px] h-[29px] bg-white border md:border-black border-theme3 flex items-center gap-2">
          PREMIUM
          <span className="text-[9px] bg-gray-500 text-white px-2 py-[2px] rounded">
            NEW
          </span>
        </button>
      </div>

      {/* ------------ TABS ------------ */}
      <div className="flex border-b max-md:mt-2 max-md:mb-1 bg-[#fafafa] md:py-2 md:gap-2 overflow-x-auto max-md:border-y max-md:border-theme3">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`md:px-3 px-3.5 max-md:border-r max-md:border-r-theme3 md:py-1.5 py-2 md:rounded text-[12px] text-nowrap font-semibold text-[#000000] ${activeTab === tab
              ? "bg-gradient-gold  "
              : "bg-gray-100 border-gray-300  hover:bg-gradient-gold"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>


      {activeTab === "ALL" ? (
        tabs
          .filter((t) => t !== "ALL")
          .map((category) => {
            const items = fancyData.filter((d) => d.category === category);

            console.log('====================================');

            console.log('====================================');
            if (items.length === 0) return null;

            return (
              <div key={category}>
                <div className="w-full flex items-center bg-[#f3f3f3]">
                  <div className="w-[58.33333333%]">
                    <div className="xl:flex hidden items-center bg-gradient-gold px-4 py-2 relative w-[75%] h-[32px]"
                      style={{ clipPath: "polygon(0 0, 90% 0, 100% 100%, 0% 100%)" }}>
                      <div className="flex items-center gap-2 text-black font-semibold text-[11px] uppercase">
                        {category}
                      </div>
                    </div>
                    <div className="flex xl:hidden text-xs font-bold items-center bg-gradient-gold px-3 py-2 relative h-[32px] odd-heading  before:content-[''] before:w-[20px] before:h-full before:absolute before:-right-[10px] before:top-0 before:skew-[339deg] before:bg-[linear-gradient(94deg,_transparent,_#b6842d,_#ebda8d_55%,_#b7862f)] before:skew-x-[-339deg]">
                      {category}
                    </div>
                  </div>
                  <div className="w-[8.33333333%] max-md:hidden"></div>
                  <div className="flex-1 bg-[#f3f3f3] grid md:grid-cols-2 grid-cols-1 gap-2 items-center justify-center max-md:pl-7 md:px-4 py-2 h-[32px] md:w-[33.33333333%] w-[41.666667%]">
                    <div className="grid grid-cols-2 md:gap-1">
                      <span className="md:text-blue-600 text-[12px] md:font-semibold font-bold text-center">NO</span>
                      <span className="md:text-red-600 text-[12px] md:font-semibold font-bold text-center">YES</span>
                    </div>
                  </div>
                </div>
                {items.map((item) => {
                  return (
                    <div key={item.id}
                      className="flex items-center justify-between md:border-b py-2 md:bg-white bg-[#f1f1f1]"
                    >
                      <div className="md:text-[13px] text-xs w-[58.33333333%] md:px-3 px-2 font-semibold flex items-center gap-1">
                        <CiStar className="md:text-gray-300 text-gray-400 text-[20px]" />
                        {item.title}

                        {(() => {
                          const { current, projected } = exposureForItem(item);


                          const cur = Number(current || 0);
                          const proj = projected !== null ? Number(projected) : null;

                          return (
                            <div className="mt-0.5">

                              {/* CURRENT */}
                              <div
                                className={`text-[12px] exposure-value ${cur === 0 ? "hide-exposure" :
                                  cur > 0 ? "text-green-600" :
                                    "text-red-600"
                                  }`}
                              >
                                {cur > 0 ? `+${cur.toFixed(2)}` : cur.toFixed(2)}
                              </div>

                              {/* PROJECTED */}
                              {proj !== null && (
                                <div
                                  className={`text-[12px] ${proj > 0 ? "text-green-700 font-semibold" :
                                    proj < 0 ? "text-red-700 font-semibold" :
                                      "hide-exposure"
                                    }`}
                                >
                                  ({proj > 0 ? `+${proj.toFixed(2)}` : proj.toFixed(2)})
                                </div>
                              )}
                            </div>
                          );
                        })()}
                      </div>
                      <div className="w-[8.33333333%] max-md:hidden"></div>
                      <div className="md:w-[33.33333333%] w-[41.666667%] max-md:pl-7 grid md:grid-cols-2 gap-2 md:px-4">
                        <div className="grid grid-cols-2 md:gap-1">
                          <div
                            onClick={() => {
                              const sel = parseSelection(item);

                              setActiveSelectionId(sel.id);

                              setBetData({
                                stake: 0,
                                odds: item.no.price,
                                size: item.no.size,
                                betType: "lay",
                                isBack: false,

                                isLay: true,

                                selectionId: sel.id,
                                runnerId: sel.id,
                                runnerName: sel.name,

                                eventId: item.raw.eventId,
                                eventName: item.raw.eventName,
                                eventTypeId: item.raw.eventTypeId,

                                marketId: item.raw.marketId,
                                marketName: item.raw.marketName,
                                marketType: item.raw.marketType,

                                betDelay: betDelays,
                              });
                            }}
                            className="md:w-[60px] md:h-[36px] h-[40px] flex items-center justify-center flex-col bg-[#f8d0ce] md:rounded text-center cursor-pointer hover:bg-[#ffbdbd]"
                          >
                            <div className="md:text-[12px] text-[13px] text-[#39415f] md:font-semibold font-bold">
                              {item.no.price}
                            </div>
                            <div className="text-[9px] text-[#39415f]">{item.no.size}</div>
                          </div>
                          {/* YES */}
                          <div
                            onClick={() => {
                              const sel = parseSelection(item);

                              setActiveSelectionId(sel.id);

                              setBetData({
                                stake: 0,
                                odds: item.yes.price,
                                size: item.yes.size,

                                betType: "back",
                                isBack: true,
                                isLay: false,

                                selectionId: sel.id,
                                runnerId: sel.id,
                                runnerName: sel.name,

                                eventId: item.raw.eventId,
                                eventName: item.raw.eventName,
                                eventTypeId: item.raw.eventTypeId,

                                marketId: item.raw.marketId,
                                marketName: item.raw.marketName,
                                marketType: item.raw.marketType,

                                betDelay: betDelays,
                              });
                            }}
                            className="md:w-[60px] md:h-[36px] h-[40px] flex items-center justify-center flex-col bg-[#a5d9fe] md:rounded text-center cursor-pointer hover:bg-[#add7ff]"
                          >
                            <div className="md:text-[12px] text-[13px] text-[#39415f] md:font-semibold font-bold">
                              {item.yes.price}
                            </div>
                            <div className="text-[9px] text-[#39415f]">{item.yes.size}</div>
                          </div>

                        </div>
                        <div className="text-[9px] text-gray-600 text-center max-md:hidden">
                          MIN:{min}  <br />
                          MAX:{max}K
                        </div>
                      </div>
                      {showPlaceBet && activeSelectionId === item.selectionId && (
                        <div className="xl:hidden  ">
                          <PlaceBet
                            betData={betData}
                            setBetData={setBetData}
                            onCancel={onCancel}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}

              </div>
            );
          })
      ) : (
        // Normal view for specific tabs
        <>
          <div className="w-full flex items-center bg-[#f3f3f3]">
            <div className="w-[58.33333333%]">
              <div className="xl:flex hidden items-center bg-gradient-gold px-4 py-2 relative w-[75%] h-[32px]"
                style={{ clipPath: "polygon(0 0, 90% 0, 100% 100%, 0% 100%)" }}>
                <div className="flex items-center gap-2 text-black font-semibold text-[11px] uppercase">
                  {activeTab}
                </div>
              </div>
              <div className="flex xl:hidden text-xs font-bold items-center bg-gradient-gold px-3 py-2 relative h-[32px] odd-heading  before:content-[''] before:w-[20px] before:h-full before:absolute before:-right-[10px] before:top-0 before:skew-[339deg] before:bg-[linear-gradient(94deg,_transparent,_#b6842d,_#ebda8d_55%,_#b7862f)] before:skew-x-[-339deg]">
                {activeTab}
              </div>
            </div>
            <div className="w-[8.33333333%] max-md:hidden"></div>
            <div className="flex-1 bg-[#f3f3f3] grid md:grid-cols-2 grid-cols-1 gap-2 items-center justify-center max-md:pl-7 md:px-4 py-2 h-[32px] md:w-[33.33333333%] w-[41.666667%]">
              <div className="grid grid-cols-2 md:gap-1">
                <span className="md:text-blue-600 text-[12px] md:font-semibold font-bold text-center">NO</span>
                <span className="md:text-red-600 text-[12px] md:font-semibold font-bold text-center">YES</span>
              </div>
            </div>

          </div>

          {filteredData.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b py-2 px-2 bg-white"
            >
              <div className="text-[13px] w-[60%]">{item.title}</div>
              {(() => {
                const { current, projected } = exposureForItem(item);

                const cur = Number(current || 0);
                const proj = projected !== null ? Number(projected) : null;

                return (
                  <div className="mt-0.5">

                    {/* CURRENT */}
                    <div
                      className={`text-[12px] exposure-value ${cur === 0 ? "hide-exposure" :
                          cur > 0 ? "text-green-600" :
                            "text-red-600"
                        }`}
                    >
                      {cur > 0 ? `+${cur.toFixed(2)}` : cur.toFixed(2)}
                    </div>

                    {/* PROJECTED */}
                    {proj !== null && (
                      <div
                        className={`text-[12px] ${proj > 0 ? "text-green-700 font-semibold" :
                            proj < 0 ? "text-red-700 font-semibold" :
                              "hide-exposure"
                          }`}
                      >
                        ({proj > 0 ? `+${proj.toFixed(2)}` : proj.toFixed(2)})
                      </div>
                    )}
                  </div>
                );
              })()}

              <div className="flex gap-2">


                <div
                  onClick={() => {
                    const sel = parseSelection(item);

                    setActiveSelectionId(sel.id);

                    setBetData({
                      stake: 0,
                      odds: item.no.price,
                      size: item.no.size,

                      betType: "lay",
                      isBack: false,
                      isLay: true,

                      selectionId: sel.id,
                      runnerId: sel.id,
                      runnerName: sel.name,

                      eventId: item.raw.eventId,
                      eventName: item.raw.eventName,
                      eventTypeId: item.raw.eventTypeId,

                      marketId: item.raw.marketId,
                      marketName: item.raw.marketName,
                      marketType: item.raw.marketType,

                      betDelay: betDelays,
                    });
                  }}
                  className="w-[60px] h-[36px] bg-[#f8d0ce] rounded text-center cursor-pointer hover:bg-[#ffbdbd]"
                >
                  <div className="text-[12px] text-[#39415f] font-semibold">
                    {item.no.price}
                  </div>
                  <div className="text-[9px] text-[#39415f]">{item.no.size}</div>
                </div>


                {/* YES */}
                <div
                  onClick={() => {
                    const sel = parseSelection(item);

                    setActiveSelectionId(sel.id);

                    setBetData({
                      stake: 0,
                      odds: item.yes.price,
                      size: item.yes.size,

                      betType: "back",
                      isBack: true,
                      isLay: false,

                      selectionId: sel.id,
                      runnerId: sel.id,
                      runnerName: sel.name,

                      eventId: item.raw.eventId,
                      eventName: item.raw.eventName,
                      eventTypeId: item.raw.eventTypeId,

                      marketId: item.raw.marketId,
                      marketName: item.raw.marketName,
                      marketType: item.raw.marketType,

                      betDelay: betDelays,
                    });
                  }}
                  className="w-[60px] h-[36px] bg-[#a5d9fe] rounded text-center cursor-pointer hover:bg-[#add7ff]"
                >
                  <div className="text-[12px] text-[#39415f] font-semibold">
                    {item.yes.price}
                  </div>
                  <div className="text-[9px] text-[#39415f]">{item.yes.size}</div>
                </div>


                <div className="text-[9px] text-gray-600 w-[75px]">
                  MIN:{min}  <br />
                  MAX:{max}K
                </div>
              </div>
              {showPlaceBet && activeSelectionId === item.selectionId && (
                <div className="xl:hidden  ">
                  <PlaceBet
                    betData={betData}
                    setBetData={setBetData}
                    onCancel={onCancel}
                  />
                </div>
              )}
            </div>
          ))}

        </>
      )}

    </div>
  );
};

export default FancySection;
