import React, { memo, useCallback, useMemo } from 'react';
import { useDispatch } from 'react-redux';
import { setBetPlacingData } from '../../../store/slices/betPlacingSlice/betPlacingSlice';


// ⭐ FULL WIDTH BALL RUNNING UI
const BallRunningButton = () => (
  <div className="col-span-2 w-full md:h-[35px] h-[40px] flex items-center justify-center
  md:shadow-[inset_0_0_0_1px_#ff000057] md:text-[#39415f] text-[#ff0000] max-md:font-bold md:rounded text-xs md:bg-white bg-[#b2b2b2d9]">
    BALL RUNNING
  </div>
);


const OddButton = memo(({
  market,
  oddData,
  isBack,
  marketNum,
  isFancy = false,
  isInactive = false,
  isRacing = false,
}) => {

  const dispatch = useDispatch();


  const isBtnNotActive = useMemo(() => {
    if (isFancy) {
      return (
        market?.marketBook?.status !== "OPEN" ||
        market?.marketBook?.status === "SUSPENDED" ||
        isInactive
      );
    } else {
      return (
        market?.marketBook?.status !== "OPEN" ||
        !oddData?.runner?.status ||
        oddData?.runner?.status === "SUSPENDED" ||
        isInactive
      );
    }
  }, [isFancy, market, oddData, isInactive]);



  // ⭐ BALL RUNNING CONDITION
  const isBallRunning =
    isFancy &&
    (
      market?.marketBook?.status !== "OPEN" ||
      !oddData?.price ||
      oddData?.price <= 0 ||
      !oddData?.size ||
      oddData?.size <= 0
    );

  // ⭐ FULL WIDTH BALL RUNNING ONLY ON FIRST BUTTON (NO button)
  if (isBallRunning) {
    if (!isBack) {
      return <BallRunningButton />; // FULL width col-span-2
    } else {
      return null; // YES side hidden
    }
  }



  const onSelect = useCallback(() => {
    const data = {
      marketId: market?.marketBook?.marketId || market?.marketId,
      marketType: market?.marketType,
      marketName: market?.marketName,
      completeMarket: market,
      runnerId: oddData?.runner?.id,
      runnerName: oddData?.runner?.name,
      isBack,
      eventTypeId: market?.eventTypeId,
      eventId: market?.eventId,
      eventName: market?.eventName,
      price: oddData?.price,
      prevPrice: oddData?.price,
      size: oddData?.size,
      isCashOut: false,
    };

    dispatch(setBetPlacingData(data));
  }, [market, oddData]);



  // ⭐ NORMAL FANCY BUTTON
  if (isFancy) {
    return (
      <div
        className={`md:w-[60px] md:h-[36px] h-[40px] flex items-center justify-center flex-col
        ${isBack ? 'bg-[#a5d9fe]' : 'bg-[#f8d0ce]'} md:rounded cursor-pointer`}
        onClick={() => {
          if (!isBtnNotActive && oddData?.price > 0) onSelect();
        }}
      >
        <div className="md:text-[12px] text-[13px] text-[#39415f] font-bold">
          {oddData?.price || "-"}
        </div>
        <div className="text-[9px] text-[#39415f]">{oddData?.size || "-"}</div>
      </div>
    );
  }



  // ⭐ NORMAL MARKET BUTTON
  return (
    <div
      className={`py-[0.12em] px-[0.5em] xl:rounded-[4px] xl:h-[35px] h-[40px]
      flex items-center justify-center flex-col
      ${isBack ? 'bg-[#b1e1ff]' : 'bg-[#ffd5da]'} cursor-pointer`}
      onClick={() => {
        if (!isBtnNotActive && oddData?.price > 1) onSelect();
      }}
    >
      <div className="font-bold text-[12px]">{oddData?.price || ""}</div>
      <div className="text-[9px]">{oddData?.size || ""}</div>
    </div>
  );
},
(prevProps, nextProps) =>
  prevProps.oddData?.price === nextProps.oddData?.price &&
  prevProps.oddData?.size === nextProps.oddData?.size &&
  prevProps.market?.marketBook?.status === nextProps.market?.marketBook?.status &&
  prevProps.oddData?.runner?.status === nextProps.oddData?.runner?.status &&
  prevProps.isInactive === nextProps.isInactive
);

export default OddButton;
