import React, { useState, useMemo } from 'react';
import SessionMarket from './SessionMarket';

const SESSION_MARKET_TABS = [
  "ALL",
  "SESSIONS",
  "FANCY1",
  "ODD/EVEN",
  "BALL BY BALL",
  "METER",
  "KHADDA",
];

const MARKET_MAP = {
    'SESSIONS': "Normal",
    'FANCY1': 'fancy1',
    'ODD/EVEN': "oddeven",
    'BALL BY BALL': 'Ball By Ball',
    'METER': 'meter',
    'KHADDA': 'khado',
};

const SessionMarketsGroups = ({ groups, betPlacing }) => {
    const [activeTab, setActiveTab] = useState('ALL');

    const filteredGroups = useMemo(() => {
        if (activeTab === 'ALL') {
            return groups;
        }

        const mappedName = MARKET_MAP[activeTab];
        if (!mappedName) return [];

        const matchedGroup = groups?.find(
            group => group.name === mappedName || group.name === activeTab
        );

        return matchedGroup ? [matchedGroup] : [];
    }, [groups, activeTab]);


    const MarketHeader = ({ name }) => (
        <div className="w-full flex items-center bg-[#f3f3f3]">
            <div className="w-[58.33333333%]">
                <div 
                    className="xl:flex hidden items-center bg-gradient-gold px-4 py-2 relative w-[75%] h-[32px]"
                    style={{ clipPath: "polygon(0 0, 90% 0, 100% 100%, 0% 100%)" }}
                >
                    <div className="flex items-center gap-2 text-black font-semibold text-[11px] uppercase">
                        {name === 'Normal' ? "SESSION" : name}
                    </div>
                </div>
                <div className="flex xl:hidden text-xs font-bold items-center bg-gradient-gold px-3 py-2 relative h-[32px] odd-heading before:content-[''] before:w-[20px] before:h-full before:absolute before:-right-[10px] before:top-0 before:skew-[339deg] before:bg-[linear-gradient(94deg,_transparent,_#b6842d,_#ebda8d_55%,_#b7862f)] before:skew-x-[-339deg]">
                    {name === 'Normal' ? "SESSION" : name}
                </div>
            </div>
            <div className="w-[8.33333333%] max-md:hidden"></div>
            <div className="flex-1 bg-[#f3f3f3] grid md:grid-cols-2 grid-cols-1 gap-2 items-center justify-center max-md:pl-7 py-2 h-[32px] md:w-[33.33333333%] w-[41.666667%]">
                <div className="grid grid-cols-2 md:gap-1">
                    <span className="md:text-blue-600 text-[12px] md:font-semibold font-bold text-center">NO</span>
                    <span className="md:text-red-600 text-[12px] md:font-semibold font-bold text-center">YES</span>
                </div>
            </div>
        </div>
    );

    return (
        <div className="mt-2 shadow-md rounded-lg overflow-hidden bg-white">
            <div className="flex gap-3 p-[5px] bg-[#F1F1F1]">
                <button className="px-[45px] max-md:w-full py-[5.5px] rounded-[5px] uppercase text-xs font-semibold bg-[linear-gradient(180deg,#ffcc2e_0%,#ffbd14_100%)]">
                    FANCY
                </button>
                <button className="px-[45px] max-md:w-full py-[5.5px] rounded-[5px] uppercase text-xs border md:border-black border-theme3 max-md:text-theme3 relative font-semibold hover:border-transparent hover:bg-[linear-gradient(180deg,#ffcc2e_0%,#ffbd14_100%)]">
                    PREMIUM
                    <span className="text-[9px] absolute bg-black text-white px-1 py-[3px] leading-[9px] rounded-[3px] blink top-[2px] right-2">
                        NEW
                    </span>
                </button>
            </div>

            <div className="flex border-b max-md:mt-2 max-md:mb-1 bg-[#fafafa] md:py-2 md:gap-2 overflow-x-auto max-md:border-y max-md:border-theme3">
                {SESSION_MARKET_TABS.map((tab) => (
                    <button
                        key={`session-tab-${tab}`}
                        onClick={() => setActiveTab(tab)}
                        className={`md:px-3 px-3.5 max-md:border-r max-md:border-r-theme3 md:py-1.5 py-2 md:rounded text-[12px] text-nowrap font-semibold text-[#000000] transition-colors ${
                            activeTab === tab
                                ? "bg-gradient-gold"
                                : "bg-gray-100 border-gray-300 hover:bg-gradient-gold"
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {filteredGroups && filteredGroups.length > 0 ? (
                filteredGroups.map((marketGroup, marketIndex) => (
                    <div key={`session-marketGroup-${marketIndex}`}>
                        <MarketHeader name={marketGroup?.name || activeTab} />

                        {marketGroup?.items && marketGroup.items.length > 0 ? (
                            marketGroup.items.map((item) => (
                                <SessionMarket 
                                    key={item?.marketId} 
                                    data={item}
                                    betPlacing={betPlacing}
                                />
                            ))
                        ) : (
                            <div className="py-8 text-center text-gray-500 text-sm">
                                No markets available
                            </div>
                        )}
                    </div>
                ))
            ) : (
                <div className="py-8 text-center text-gray-500 text-sm">
                    No markets available for {activeTab}
                </div>
            )}
        </div>
    );
};

export default SessionMarketsGroups;
