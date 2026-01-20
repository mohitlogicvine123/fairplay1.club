import React, { memo, useCallback } from 'react'
import { useDispatch } from 'react-redux';
import { formatCashoutData, minmaxformatter } from '../../../utils/formatters';
import OddButton from './EventOddButton';
import PlaceBet from '../../../components/placeBet/PlaceBet';
import { marketProfitCalculate } from '../../../utils/helpers';
import { toast } from 'react-toastify';
import { setBetPlacingData, setStake } from '../../../store/slices/betPlacingSlice/betPlacingSlice';


const RegularMarket = ({ data, betPlacing, openBets }) => {
    const dispatch = useDispatch();

    const renderOdds = useCallback((item, runner) => {
        const status =  (item?.status != "ACTIVE" || data?.marketBook?.status!= "OPEN")? 'SUSPENDED' : 'OPEN';
 
        const transformData = (data) => {
            const result = {};
            
            for (let i = 2; i >= 0; i--) {
                if(!!data?.availableToBack) {
                    result[`back${i}`] = {
                        price: data?.availableToBack[`price${i === 0 ? '' : i}`],
                        kprice: data?.availableToBack[`kprice${i === 0 ? '' : i}`],
                        size: data?.availableToBack[`size${i === 0 ? '' : i}`]
                    };
                }else {
                    result[`back${i}`] = {price: undefined, kprice: undefined, size: undefined}
                }

                if(!!data?.availableToLay) {
                    result[`lay${i}`] = {
                        price: data?.availableToLay[`price${i === 0 ? '' : i}`],
                        kprice: data?.availableToLay[`kprice${i === 0 ? '' : i}`],
                        size: data?.availableToLay[`size${i === 0 ? '' : i}`]
                    };
                }else {
                    result[`lay${i}`] = {price: undefined, kprice: undefined, size: undefined}
                }
            }
            
            return result;
        };
        
        const matchOddData = transformData(item);
        return (
            <>
                <OddButton
                    market={data}
                    isBack={true}
                    oddData={{ ...matchOddData?.back2, runner }}
                    marketNum={2}
                    isInactive={data?.marketType != 'MATCH_ODDS' || !!status?.localeCompare("OPEN")}
                    // isRacing={isRacing}
                />
                <OddButton
                    market={data}
                    isBack={true}
                    oddData={{ ...matchOddData?.back1, runner }}
                    marketNum={1}
                    isInactive={data?.marketType != 'MATCH_ODDS' || !!status?.localeCompare("OPEN")}
                    // isRacing={isRacing}
                />
                <OddButton
                    market={data}
                    isBack={true}
                    oddData={{ ...matchOddData?.back0, runner }}
                    marketNum={0}
                    isInactive={!!status?.localeCompare("OPEN")}
                    // isRacing={isRacing}
                />
                <OddButton
                    market={data}
                    isBack={false}
                    oddData={{ ...matchOddData?.lay0, runner }}
                    marketNum={0}
                    isInactive={!!status?.localeCompare("OPEN")}
                    // isRacing={isRacing}
                />
                <OddButton
                    market={data}
                    isBack={false}
                    oddData={{ ...matchOddData?.lay1, runner }}
                    marketNum={1}
                    isInactive={data?.marketType != 'MATCH_ODDS' || !!status?.localeCompare("OPEN")}
                    // isRacing={isRacing}
                />
                <OddButton
                    market={data}
                    isBack={false}
                    oddData={{ ...matchOddData?.lay2, runner }}
                    marketNum={2}
                    isInactive={data?.marketType != 'MATCH_ODDS' || !!status?.localeCompare("OPEN")}
                    // isRacing={isRacing}
                />
            </>
        );
    }, [data]);
    

    const renderExposure = useCallback((runnerId, item, index) => {
        let number = 0, calced;
        
        number = marketProfitCalculate(openBets, 
            item?.selectionId !== undefined
            ? item?.selectionId
            : data?.runners[index]?.selectionId, data?.marketId);
        
        if (betPlacing.marketId == data.marketId) {
            if (betPlacing.runnerId == runnerId) {
                if (betPlacing.isBack) {
                    const profit = ( betPlacing.stake * betPlacing.price - betPlacing.stake).toFixed(2);
                    calced = (number) + Number(profit) * 1;
                } else {
                    const profit = ( betPlacing.stake * betPlacing.price - betPlacing.stake).toFixed(2);
                    calced = (number) + Number(profit) * -1;
                }
            } else {
                calced = betPlacing.isBack
                ? number - Number(betPlacing.stake)
                : number - Number(betPlacing.stake) * -1;
            }
        }


        return (
            <div className="mt-0.5">

            <span
                className={`text-[12px] exposure-value ${number === 0 ? "hide-exposure" :
                    number > 0 ? "text-green-600" :
                    "text-red-600"
                }`}
            >
                {number > 0 ? `+${number?.toFixed(2)}` : number?.toFixed(2)}
            </span>
            &nbsp;

            {calced !== null && (
                <span
                    className={`text-[12px] ${calced > 0 ? "text-green-700 font-semibold" :
                    calced < 0 ? "text-red-700 font-semibold" :
                        "hide-exposure"
                    }`}
                >
                    ({calced > 0 ? `+${calced?.toFixed(2)}` : calced?.toFixed(2)})
                </span>
            )}
            </div>
        )
    }, [data, betPlacing, openBets]);


    const handleCashoutRequest = () => {
        if(openBets?.length>0) {
            const cashoutData = formatCashoutData(data, openBets);
            if(!cashoutData) {
                toast.error('You are not eligible for cashout!');
                return;
            }
            console.log('cashoutData: ', cashoutData)
            dispatch(setBetPlacingData(cashoutData));
            dispatch(setStake(cashoutData?.stake));
        }
    }


    return (
        <div className="sm:mt-1 mt-1.5 mb-3 overflow-hidden shadow-md ">
            {/* TOP GOLD BAR */}
            <div className="w-full grid md:grid-cols-2 grid-cols-12 items-center bg-[#f3f3f3] relative">
                <div className="flex items-center bg-gradient-gold md:px-4 px-2 py-2 relative md:w-[75%] max-md:col-span-8 md:h-[32px] h-[34px] odd-heading  before:content-[''] before:w-[20px] before:h-full before:absolute before:-right-[10px] before:top-0 before:skew-[339deg] before:bg-[linear-gradient(94deg,_transparent,_#b6842d,_#ebda8d_55%,_#b7862f)] before:skew-x-[-339deg]">
                    <div className="flex items-center gap-2 text-black font-semibold text-[11px] uppercase">
                        <img
                            className="w-[20px] h-[20px]"
                            src="assets/img/star.png"
                            alt=""
                        />
                        <span>{data?.marketName}</span>
                    </div>
                    {(data?.runners?.length <= 2 && data?.marketType!=='Toss')&& (
                        <button 
                            className="ml-3 md:bg-[#fff600] bg-black max-md:border md:text-black text-white text-[12px] px-2 py-0.5 rounded-[4px]"
                            onClick={()=> {
                                if(openBets.some((item) => item.marketId === data.marketId)) {
                                    handleCashoutRequest();
                                }
                            }}
                        >
                            Cashout
                        </button>
                    )}
                </div>
                <div className="flex-1 bg-[#f3f3f3] grid md:grid-cols-2 max-md:col-span-4 items-center md:justify-between justify-end md:pl-4 max-md:px-2 md:pr-1 md:py-2 ">
                    <div className="text-[9px] md:font-bold md:absolute left-[48%]">
                        MIN:{(!betPlacing?.limitStatus && data?.marketType!='Toss')? (data?.minlimit || 0) : minmaxformatter(betPlacing?.minMaxAll, data?.eventTypeId, data?.marketType)?.min}
                        &nbsp;MAX:{(!betPlacing?.limitStatus && data?.marketType!='Toss')? (data?.maxlimit || 0) : minmaxformatter(betPlacing?.minMaxAll, data?.eventTypeId, data?.marketType)?.max}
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
                <div className="w-[58.333333%]"></div>
                <div className="w-[41.666667%] flex">
                    <div className="w-[50%] font-bold text-xs text-center uppercase">Back</div>
                    <div className="w-[50%] font-bold text-xs text-center uppercase">Lay</div>
                </div>
            </div>

            {(data?.marketBook?.runners)?.map((item, itemIndex) => {
                const runner = {
                    id:  (!!item?.selectionId)? item?.selectionId : (Array.isArray(data?.runners))? data?.runners[itemIndex]?.selectionId : '',
                    name:  (!!item?.runnerName)? item?.runnerName : (Array.isArray(data?.runners))? data?.runners[itemIndex]?.runnerName : '',
                    status:  (item?.status != "ACTIVE" || data?.marketBook?.status!= "OPEN")? 'SUSPENDED' : 'OPEN',
                };

                return (
                    <div key={`${item?.id}-${itemIndex}`}>
                        <div className="grid md:grid-cols-2 grid-cols-12 items-center border-b border-[#e5e5e5] justify-between bg-[#f8f8f8] py-[1px]">
                            <div className="px-2 max-md:col-span-7">
                                <div className="text-[12px] font-semibold text-[#000]">
                                    {runner.name}
                                </div>
                                {renderExposure(runner?.id, item, itemIndex)}
                            </div>

                            {!!runner.status?.localeCompare("OPEN")?
                                <div className="md:ml-4 text-xs text-[#333] rounded-[5px] xl:h-[35px] h-[40px] bg-white text-center shadow-[inset_0_0_0_1px_#ff000057] flex justify-center items-center uppercase max-md:col-span-5 max-md:bg-[#b2b2b2]/85 max-md:tracking-[1px] max-md:text-[11px] max-md:font-bold max-md:text-[red] max-md:shadow-none max-md:rounded-none">{runner.status}</div>
                                :
                                <div className="max-md:col-span-5 grid md:grid-cols-6 grid-cols-2 md:gap-1 gap-[1px] md:pl-4">
                                    {renderOdds(item, runner)}
                                </div>
                            }

                        </div>
                        {(betPlacing?.marketId == data?.marketId)
                        && (betPlacing?.runnerId == runner.id)
                        && (!runner?.status?.localeCompare("OPEN"))
                        && (
                            <div className="xl:hidden  ">
                                <PlaceBet />
                            </div>
                        )}
                    </div>
                );
            })}

            {!!data?.message&& (
                <div className="py-0.5 text-[12px] h-5  text-[#333333]  border border-t-0">
                    <marquee>
                        {data?.message}
                    </marquee>
                </div>
            )}
        </div>
    );
}

export default memo(RegularMarket, (prevProps, nextProps) => (
    JSON.stringify(prevProps.data?.marketBook?.runners) === JSON.stringify(nextProps.data?.marketBook?.runners) &&
    prevProps.betPlacing?.marketId === nextProps.betPlacing?.marketId &&
    prevProps.betPlacing?.runnerId === nextProps.betPlacing?.runnerId &&
    prevProps.betPlacing?.stake === nextProps.betPlacing?.stake &&
    prevProps.openBets?.length === nextProps.openBets?.length
));