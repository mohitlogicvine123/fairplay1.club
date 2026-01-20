import React, { useState } from "react";

// Example component that reproduces the UI shown in the image.
// Tailwind CSS is used for styling (as you asked in previous messages).




const WinMatchSection = ({ setBetData, betData }) => {
  const calculatePL = (item) => {
    if (!betData?.odds || !betData?.stake) return null;
    const stake = parseFloat(betData.stake);
    const odds = parseFloat(betData.odds);
    const profit = (odds - 1) * stake;
    const loss = -stake;

    if (betData.selectionId === item.selectionId) {
      return betData.betType === "back"
        ? { profit, loss: 0 }
        : { profit: 0, loss };
    } else {
      return betData.betType === "back"
        ? { profit: 0, loss }
        : { profit, loss: 0 };
    }
  };
  const staticOddsData = [
    {
      selectionId: "team1",
      runnerName: "Manchester United", isSuspended: false,
      ex: {
        availableToBack: [
          { price: 0, size: 0 },
          { price: 0, size: 0 },
          { price: 1.8, size: 900 },
        ],
        availableToLay: [
          { price: 1.9, size: 800 },
          { price: 0, size: 0 },
          { price: 0, size: 0 },
        ],
      },
    },
    {
      selectionId: "team2",
      runnerName: "Arsenal FC",
      isSuspended: false,
      ex: {
        availableToBack: [
          { price: 2.6, size: 1500 },
          { price: 2.58, size: 1400 },
          { price: 2.55, size: 1300 },
        ],
        availableToLay: [
          { price: 2.65, size: 1200 },
          { price: 2.68, size: 1100 },
          { price: 2.7, size: 1000 },
        ],
      },
    },
  ];
  const formatNumber = (num) => Number(num).toLocaleString("en-IN");

  return (
    <div className="max-w-4xl mx-auto my-6">
      <div className="w-full flex items-center">
        <div className="flex items-center bg-gradient-gold px-4 py-2 relative w-[35%] h-[32px]"
          style={{ clipPath: "polygon(0 0, 90% 0, 100% 100%, 0% 100%)" }}>

          <div className="flex items-center gap-2 text-black font-semibold text-[11px] uppercase">
            <img className="w-[20px] h-[20px]" src="assets/img/star.png" alt="" />
            <span>Who will Win the Match?</span>
          </div>


        </div>

        <div className="flex-1 bg-[#f3f3f3] flex items-center justify-center px-4 py-2 h-[32px]">
          <div className="text-[9px]  font-bold relative left-10">
            MIN:100 MAX:5K
          </div>

        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {staticOddsData.map((item) => {
            const pl = calculatePL(item);
            const topBack = item.ex.availableToBack[0];

            return (
              <div key={item.selectionId} className="flex-1">
                <div className="text-center mb-3">
                  <div className="text-[12px] font-semibold text-[#39415F]">{item.runnerName}</div>
                </div>

                <div className="flex justify-center">
                  {item.isSuspended ? (
                    <div className="w-80 h-14 flex items-center justify-center border border-red-400 text-red-600 font-semibold rounded-md">
                      SUSPENDED
                    </div>
                  ) : (
                    <button
                      onClick={() =>
                        setBetData((prev) => ({
                          ...prev,
                          type: "odds",
                          stake: betData.stake || 0,
                          odds: topBack.price,
                          betType: "back",
                          selectionId: item.selectionId,
                          teamName: item.runnerName,
                        }))
                      }
                      className="w-[75%] h-[35px] rounded-lg bg-[#a5d9fe] hover:bg-[#9bd3ff] flex flex-col items-center justify-center shadow-md px-4"
                    >
                      <div className="font-bold text-[12px]">{topBack.price}</div>
                    </button>
                  )}
                </div>

                <div className="mt-2 text-center">
                  {pl && (
                    <div
                      className={`text-sm ${pl.profit > 0
                          ? "text-green-600"
                          : pl.loss < 0
                            ? "text-red-600"
                            : "text-gray-600"
                        }`}
                    >
                      {pl.profit > 0 && `+${pl.profit.toFixed(2)}`}
                      {pl.loss < 0 && pl.loss.toFixed(2)}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
export default WinMatchSection