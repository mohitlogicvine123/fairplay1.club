import React from "react";
import { RiInformationFill } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { openRulesModal } from "../../../store/slices/modalSlice/modalSlice";
import PlaceBet from "../../../components/placeBet/PlaceBet";
import { marketProfitCalculate, session_oddExposure, sessionExposure } from "../../../utils/calculatePl";
const BookmakerSection = ({
  bookmakerData,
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

  const backOrder = [2, 1, 0];
  const layOrder = [0, 1, 2];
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
  const calculateBookmakerExposure = (marketBets, selectionId) => {
    let exposure = 0;

    marketBets.forEach(bet => {
      const stake = Number(bet.stake || 0);
      const odds = Number(bet.rate || 0);
      const isBack = String(bet.type || "").toLowerCase() === "back";

      if (String(bet.runnerId) === String(selectionId)) {
        // Same runner
        const profit = (odds - 1) * stake;
        const loss = -stake;
        exposure += isBack ? profit : loss;
      } else {
        // Opposite runner
        exposure += isBack ? -stake : stake;
      }
    });

    return exposure;
  };

  const exposureForItem = (item) => {
    const openBets = normalizedOpenBets;

    let realExposure = 0;

    // BOOKMAKER market detection
    const isBookmaker =
      String(item.marketName).toLowerCase() === "bookmaker" ||
      String(item.rawMarket?.marketType).toLowerCase() === "special";

    // BOOKMAKER CALCULATION
    if (isBookmaker) {
      realExposure = calculateBookmakerExposure(openBets.filter(b => b.marketId === item.marketId), item.selectionId);
    }

    // MATCH ODDS
    else if (marketType === "MATCH_ODDS") {
      realExposure = Number(marketProfitCalculate(openBets, item.selectionId, item.marketId) || 0);
    }

    // SESSION
    else if (marketType === "SESSION_ODDS") {
      realExposure = Number(session_oddExposure(openBets, item.marketId) || 0);
    }

    // DEFAULT SESSION EXPOSURE
    else {
      realExposure = Number(sessionExposure(openBets.filter(b => b.marketId === item.marketId)) || 0);
    }


    const editingSameMarket = showPlaceBet && betData?.marketId === item.marketId && (Number(betData?.stake) > 0 || Number(betData?.odds) > 0);

    if (!editingSameMarket) {
      return { current: realExposure, projected: null };
    }

    const stake = Number(betData.stake) || 0;
    const bestBack = Number(item.ex?.availableToBack?.[0]?.price) || 0;
    const bestLay = Number(item.ex?.availableToLay?.[0]?.price) || 0;
    const price = Number(betData.odds) || bestBack || bestLay || 0;

    const isBack = (betData.betType === "back" || betData.betType === "YES" || betData.isBack);

    let projected = realExposure;

    if (Number(betData.selectionId) == Number(item.selectionId) || String(betData.selectionId) === String(item.selectionId)) {
      const profit = (price - 1) * stake;
      const loss = -stake;
      projected = realExposure + (isBack ? profit : loss);
    } else {
      projected = realExposure + (isBack ? -stake : stake);
    }

    return { current: realExposure, projected };
  };


  const formatNumber = (num) => Number(num).toLocaleString("en-IN");

  return (
    <div className="sm:mt-1 mt-1.5 mb-3 overflow-hidden shadow-md">
      <div className="w-full grid md:grid-cols-2 grid-cols-12 items-center bg-[#f3f3f3] relative">
        <div className="flex items-center bg-gradient-gold md:px-4 px-2 py-2 relative md:w-[75%] max-md:col-span-8 md:h-[32px] h-[34px] odd-heading  before:content-[''] before:w-[20px] before:h-full before:absolute before:-right-[10px] before:top-0 before:skew-[339deg] before:bg-[linear-gradient(94deg,_transparent,_#b6842d,_#ebda8d_55%,_#b7862f)] before:skew-x-[-339deg]">
          <div className="flex items-center gap-2 text-black font-semibold text-[11px] uppercase">
            <img
              className="w-[20px] h-[20px]"
              src="assets/img/star.png"
              alt=""
            />
            <span>Bookmaker</span>
          </div>
          <button className="ml-3 md:bg-[#fff600] bg-black max-md:border md:text-black text-white text-[12px] px-2 py-0.5 rounded-[4px]">
            Cashout
          </button>
        </div>
        <div className="flex-1 bg-[#f3f3f3] grid md:grid-cols-2 max-md:col-span-4 md:gap-1 items-center md:justify-between justify-end md:px-4 px-2 md:py-2 ">
          <div className="text-[9px] md:font-bold md:absolute left-[48%]">
            MIN:{min} MAX:{max}K
          </div>
          <div className="xl:flex hidden items-center justify-center gap-6">
            <span className="text-[#0375CC] font-semibold uppercase text-[12px] relativ">
              Back
            </span>
          </div>
          <div className="xl:flex hidden items-center justify-center relative">
            <span className="text-red-600 font-semibold  uppercase text-[12px]">
              Lay
            </span>
          </div>
        </div>
      </div>
      <div className="xl:hidden flex py-0.5">
        <div className=" w-[58.333333%]"></div>
        <div className="w-[41.666667%] flex">
          <div className="w-[50%] font-bold text-xs text-center uppercase">Back</div>
          <div className="w-[50%] font-bold text-xs text-center uppercase">Lay</div>
        </div>
      </div>

      {bookmakerData?.map((item) => {


        return (
          <div>
            <div
              key={item.selectionId}
              className="grid md:grid-cols-2 grid-cols-12 items-center border-b border-[#e5e5e5] justify-between bg-white xl:py-1 py-[1px]"
            >
              {/* TEAM NAME */}
              <div className="px-2 max-md:col-span-7">
                <div className="text-[12px] font-semibold text-[#000]">
                  {item.runnerName}
                </div>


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
              <div className="max-md:col-span-5 md:pl-4">

                {/* Check suspension from API */}
                {item.status && item.status !== "ACTIVE" ? (
                  <div className="w-full h-[35px] flex items-center justify-center 
                    text-[#ff0000] font-semibold text-[12px] bg-[#b2b2b2d9]">
                    {item.status}   {/* Shows “SUSPENDED”, “CLOSED”, etc */}
                  </div>
                ) : (
                  <>
                    <div className="grid md:grid-cols-6 grid-cols-2 md:gap-1 gap-[1px]">

                      {backOrder.map((idx) => {
                        const back = item.ex.availableToBack[idx];

                        return (
                          <div
                            key={`back-${idx}`}
                            onClick={() => {

                              setBetData({
                                stake: 0,
                                odds: back.price,

                                betType: "back",
                                isBack: true,
                                isLay: false,

                                selectionId: item.selectionId,
                                runnerId: item.selectionId,
                                runnerName: item.runnerName,

                                matchName: item.eventName,
                                eventName: item.eventName,
                                eventId: item.eventId,
                                eventTypeId: item.eventTypeId,

                                marketId: item.marketId,
                                marketName: item.marketName,

                                size: back.size ?? 0,

                                marketType: item.marketType,
                                betDelay: betDelays

                              });

                              setActiveSelectionId(item.selectionId);
                            }}
                            className={`py-[0.12em] px-[0.5em]
                       xl:rounded-[4px] xl:h-[35px] 
                        h-[40px] flex flex-col items-center justify-center 
                        bg-[#c6e6ff] hover:bg-[#9bd3ff] cursor-pointer text-center
                        ${idx !== 0 ? "hidden sm:block" : ""}`}
                          >
                            <div className="font-bold text-[12px]">{back.price}</div>
                            <div className="text-[9px]">{formatNumber(back.size)}</div>
                          </div>
                        );
                      })}

                      {layOrder.map((idx) => {
                        const lay = item.ex.availableToLay[idx];

                        return (
                          <div
                            key={`lay-${idx}`}
                            onClick={() => {
                              setBetData({
                                stake: 0,
                                odds: lay.price,

                                betType: "lay",
                                isBack: false,
                                isLay: true,

                                selectionId: item.selectionId,
                                runnerId: item.selectionId,
                                runnerName: item.runnerName,

                                matchName: item.eventName,
                                eventName: item.eventName,
                                eventId: item.eventId,
                                eventTypeId: item.eventTypeId,

                                marketId: item.marketId,
                                marketName: item.marketName,

                                size: lay.size ?? 0,

                                marketType: item.marketType,
                                betDelay: betDelays
                              });

                              setActiveSelectionId(item.selectionId);
                            }}
                            className={` py-[0.12em] px-[0.5em]
                         xl:rounded-[4px] xl:h-[35px]
                        h-[40px] flex flex-col items-center justify-center 
                        bg-[#ffd6dd] hover:bg-[#ffb8c5] cursor-pointer text-center
                        ${idx !== 0 ? "hidden sm:block" : ""}`}
                          >
                            <div className="font-bold text-[12px]">{lay.price}</div>
                            <div className="text-[9px]">{formatNumber(lay.size)}</div>
                          </div>
                        );
                      })}

                    </div>
                  </>
                )}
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

      {/* Footer */}
      <div className="py-0.5 text-[12px] h-5  text-[#333333]  border border-t-0">
        <marquee>
          North West Dragons v Dolphins : Advance Toss, Fancy Bets Started 🏏
        </marquee>
      </div>
    </div>
  );
};

export default BookmakerSection;
