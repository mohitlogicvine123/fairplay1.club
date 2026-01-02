import React, { memo } from "react";
import { useSelector } from "react-redux";
import SidebarHeading from "./SidebarHeading";
import MobileStream from "./MobileStream";
import { selectMarketId } from "../../../store/selectors/selectors";
import PlaceBet from "../../../components/placeBet/PlaceBet";
import OpenBets from "../../../components/openBets";

const EventRightSidebar = () => {
  const betPlacingMarket = useSelector(selectMarketId);

  return (
    <div
      className="rightSidebar 
     xl:flex 
     flex-col 
     gap-4 
     hidden 
     w-[30%] 
     sticky 
     top-[10px] 
     h-fit"
    >
      {/* <SidebarHeading /> */}
      <MobileStream />

      {betPlacingMarket && <PlaceBet />}

      <OpenBets matchedBets={[]} />
    </div>
  );
};

export default memo(EventRightSidebar);
