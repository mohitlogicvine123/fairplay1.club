import React, { memo } from 'react';
import { IoArrowBackCircleSharp } from "react-icons/io5";
import { formatDateTime } from '../../../constants/dateFormater';
import { useSelector } from 'react-redux';
import { selectEventName, selectEventOpenDate } from '../../../store/selectors/selectors';
import { useNavigate } from 'react-router-dom';
import useIsMobileView from "../../../hooks/useIsMobile";

const EventHeader = ({ toggleScore, showScore }) => {
    const eventName = useSelector(selectEventName);
    const openDate = useSelector(selectEventOpenDate);
    const {isMobileView} = useIsMobileView(); 
    const navigate = useNavigate();

    if (isMobileView) {
        return (
            <div className="relative w-full flex justify-center items-center">

                <div
                    className="
                        flex items-center justify-center
                        bg-gradient-gold 
                        px-[5.75rem] py-2 
                        relative
                        h-[31px]
                        w-[90%]

                        /* LEFT ANGLED EDGE */
                        before:content-[''] before:w-[28px] before:h-full 
                        before:absolute before:-left-[14px] before:top-0 
                        before:bg-[linear-gradient(90deg,#b6842d,#ebda8d,#b7862f)]
                        before:skew-x-[-20deg]

                        /* RIGHT ANGLED EDGE */
                        after:content-[''] after:w-[28px] after:h-full 
                        after:absolute after:-right-[14px] after:top-0 
                        after:bg-[linear-gradient(90deg,#b6842d,#ebda8d,#b7862f)]
                        after:skew-x-[+20deg]
                    "
                >
                
                    <div className="flex items-center gap-2 text-black font-medium text-[14px] uppercase">
                    
                        <span className="truncate max-w-[19rem]">{eventName}</span>
                    </div>

                </div>

            </div>
            
        );
    }

    return (
        <div className="xl:bg-[#dedddd] mx-auto mb-1 text-black flex gap-2 justify-between items-center px-2 py-1.5">

            <div className='flex items-center gap-1'>
                <IoArrowBackCircleSharp
                    onClick={(e) => {
                        e.stopPropagation();
                        navigate("/dashboard");
                    }}
                    className="w-[20px] h-[20px]"
                />

                <div className="text-[14px] font-semibold">
                    {eventName}
                </div>

                <div className="text-[12px] ml-auto">
                    {formatDateTime(openDate)}
                </div>
            </div>

            <button
                onClick={toggleScore}
                className="ml-2 flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white text-[11px] px-3 py-1 rounded-full"
            >
                👁 Score
            </button>
        </div>
    );
};

export default memo(EventHeader);
