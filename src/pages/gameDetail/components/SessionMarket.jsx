import React, { memo } from 'react';
import { CiStar } from 'react-icons/ci';
import OddButton from './EventOddButton';
import PlaceBet from '../../../components/placeBet/PlaceBet';
import { minmaxformatter } from '../../../utils/formatters';



const SessionMarket = ({ data, betPlacing }) => {
    return (
        <>
            <div className="md:border-b bg-[#f8f8f8]">
                <div className="flex items-center justify-between">
                    <div className="md:text-[12px] text-xs w-[58.33333333%] md:px-3 px-2 font-semibold flex items-center gap-1">
                        <CiStar className="md:text-gray-300 text-gray-400 text-[20px]" />
                        {data?.marketName}
                    </div>

                    <div className="w-[8.33333333%] max-md:hidden"></div>

                    <div className="md:w-[33.33333333%] w-[41.666667%] max-md:pl-7 grid md:grid-cols-2 gap-2">
                        <div className="grid grid-cols-2 md:gap-1 md:py-1">
                            <OddButton 
                                market={data}
                                oddData={data?.marketType==='SESSION_ODDS'? 
                                    data?.fancyName=='oddeven'?
                                        { 
                                            ...data?.marketBook?.runners?.[0]?.availableToBack, 
                                            runner: { id: data?.marketBook?.runners?.[0]?.selectionId, name: data?.marketBook?.runners?.[0]?.runnerName, status: data?.marketBook?.runners?.[0]?.status }
                                        }
                                        :
                                        { 
                                            ...data?.marketBook?.runners?.[0]?.availableToLay, 
                                            runner: { id: data?.marketBook?.runners?.[0]?.selectionId, name: data?.marketBook?.runners?.[0]?.runnerName, status: data?.marketBook?.runners?.[0]?.status }
                                        }
                                    :   
                                    { 
                                        ...data?.marketBook?.availableToLay, 
                                        runner: { id:  data?._id, name: data?.marketName, status: data?.marketBook?.status }
                                    }
                                }
                                isBack={data?.fancyName=='oddeven'}
                                isFancy={true}
                            />
                            <OddButton 
                                market={data}
                                oddData={data?.marketType==='SESSION_ODDS'? 
                                    data?.fancyName=='oddeven'?
                                        { 
                                            ...data?.marketBook?.runners?.[1]?.availableToBack, 
                                            runner: { id: data?.marketBook?.runners?.[1]?.selectionId, name: data?.marketBook?.runners?.[1]?.runnerName, status: data?.marketBook?.runners?.[1]?.status }
                                        }
                                        :
                                        { 
                                            ...data?.marketBook?.runners?.[0]?.availableToBack, 
                                            runner: { id: data?.marketBook?.runners?.[0]?.selectionId, name: data?.marketBook?.runners?.[0]?.runnerName, status: data?.marketBook?.runners?.[0]?.status }
                                        }
                                    :   
                                    { 
                                        ...data?.marketBook?.availableToBack, 
                                        runner: { id:  data?._id, name: data?.marketName, status: data?.marketBook?.status }
                                    }
                                }
                                isBack={true}
                                isFancy={true}
                            />
                        </div>
                        <div className="text-[9px] flex items-center justify-center text-gray-600 text-center max-md:hidden">
                            MIN:{(betPlacing?.limitStatus)? minmaxformatter(betPlacing?.minMaxAll, data?.eventTypeId, 'SESSION')?.min : data?.minlimit}  <br />
                            MAX:{(betPlacing?.limitStatus)? minmaxformatter(betPlacing?.minMaxAll, data?.eventTypeId, 'SESSION')?.max : data?.maxlimit}
                        </div>
                    </div>
                </div>

                {(betPlacing?.marketId == data?.marketId) && 
                (!data?.marketBook?.status?.localeCompare("OPEN")) && (
                    <div className="xl:hidden w-full">
                        <PlaceBet />
                    </div>
                )}
            </div>
            <div className='flex'>
                <marquee behavior="" direction="" className="bg-[#f8f8f8] text-xs text-[#333] max-md:pt-0.5 pb-0.5 max-md:uppercase">{data?.message}</marquee>
            </div>
        </>
    );
};

export default memo(SessionMarket, (prevProps, nextProps) => (
    JSON.stringify(prevProps.data?.marketBook) == JSON.stringify(nextProps.data?.marketBook) && 
    prevProps.betPlacing?.marketId === nextProps.betPlacing?.marketId
));