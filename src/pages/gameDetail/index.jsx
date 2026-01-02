import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import { useSportPermissions } from "../../hooks/useSportPermissions";
import {
  clearEventData,
  getCricketScore,
  getEventDataSuccess,
  getEventScore,
  getEventVideo,
  getMarketData,
  setCompetitionName,
  setEventName,
  setEventOpenDate,
  setIsInplay,
} from "../../store/slices/eventSlice/eventSlice";
import { postAPIAuth } from "../../services/apiInstance";
import {
  setBetDelay,
  setLimitStatus,
  setMinMaxAll,
} from "../../store/slices/betPlacingSlice/betPlacingSlice";
import { formatBetDelayData, formatMinMaxAll } from "../../utils/formatters";
import { socket } from "../../services/socket";
import MatchRulesModal from "../../components/matchRulesModal/MatchRulesModal";
import EventHeader from "./components/EventHeader";
import EventScore from "./components/EventScore";
import SportEvent from "./components/SportEvent";
import EventRightSidebar from "./components/EventRightSidebar";
import useIsMobileView from "../../hooks/useIsMobile";
import { IoStatsChartSharp } from "react-icons/io5";
import BetsModal from "../../components/betModal";
import SidebarHeading from "./components/SidebarHeading";

const GameDetail = () => {
  const { token, data: user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showBetsModal, setShowBetsModal] = useState(false);
  const { eventTypeId, eventId } = useParams();
  const { isAllowed } = useSportPermissions();
  const [showScore, setShowScore] = useState(true);
  const { isMobileView } = useIsMobileView();

  useEffect(() => {
    if (!isAllowed(eventTypeId)) {
      navigate("/dashboard");
    }
  }, [isAllowed, eventTypeId]);

  useEffect(() => {
    if (!token) return;
    const data = { token, eventId };
    socket.emit("add-to-room", data);
  }, [eventId, token]);

  const removeFromRoom = useCallback(() => {
    if (!token) return;
    const data = { token, eventId };
    socket.emit("remove-from-room", data);
  }, [token, eventId]);

  const tryReconnect = useCallback(() => {
    if (!token) return;
    const data = { token, eventId };
    socket.emit("add-to-room", data);
  }, [token, eventId]);

  const fixScoreUrl = (url) => {
    const u = new URL(url);
    if (u.searchParams.has("theme")) {
      u.searchParams.set("theme", "winbuzz");
    }
    return u.toString();
  };

  const fetchMarketById = useCallback(() => {
    if (!token) return;

    postAPIAuth("/getMarketByIdAPI", { eventId })
      .then((res) => {
        const marketData = res?.data;
        if (marketData && marketData?.success) {
          const matchOddsData = marketData?.response?.find(
            (item) => item?.marketType === "MATCH_ODDS"
          );
          if (matchOddsData) {
            dispatch(getMarketData(matchOddsData));
            dispatch(setEventOpenDate(matchOddsData?.openDate));
            dispatch(setEventName(matchOddsData?.eventName));
            dispatch(setCompetitionName(matchOddsData?.competitionName));
            if (
              !!matchOddsData?.tv_status ||
              matchOddsData?.competitionName !== "Others"
            ) {
              dispatch(getEventVideo(matchOddsData?.url || matchOddsData?.tv));
              dispatch(getEventScore(fixScoreUrl(matchOddsData?.score)));
            }
          }

          if (marketData?.userSetting) {
            const limitStatus =
              marketData?.userSetting?.[`status_${eventTypeId}`] || false;
            dispatch(setLimitStatus(limitStatus));
            dispatch(setBetDelay(formatBetDelayData(marketData?.userSetting)));
            dispatch(setMinMaxAll(formatMinMaxAll(marketData?.userSetting)));
          }
        }
      })
      .catch((err) => {
        console.error("Error processing market data:", err);
      });
  }, [token, eventId, eventTypeId]);

  const handleEventPulse = useCallback((data) => {
    if (data && data?.length > 0) {
      const matchOddsData = data?.[0]?.[0];

      if (matchOddsData) {
        dispatch(setIsInplay(!!matchOddsData?.marketBook?.inplay));

        if (matchOddsData?.scoreHomeVirtual?.[0]) {
          dispatch(getCricketScore(matchOddsData?.scoreHomeVirtual?.[0]));
        }
      } else {
        dispatch(setIsInplay(false));
      }
      dispatch(getEventDataSuccess(data));
    }
  }, []);

  useEffect(() => {
    fetchMarketById();

    socket.on(`event-pulse-${eventId}`, handleEventPulse);
    socket.on("disconnect", tryReconnect);

    return () => {
      socket.off(`event-pulse-${eventId}`, handleEventPulse);
      socket.off("disconnect", tryReconnect);
      removeFromRoom();
      dispatch(clearEventData());
      dispatch(setLimitStatus(false));
    };
  }, [
    eventId,
    eventTypeId,
    token,
    handleEventPulse,
    tryReconnect,
    removeFromRoom,
    fetchMarketById,
    dispatch,
  ]);

  return (
    <div className="flex gap-3 md:mt-4">
      <div className="xl:w-[70%] w-full">
        <SidebarHeading />
        <div className="pb-2">
          <EventHeader
            toggleScore={() => {
              setShowScore(!showScore);
            }}
          />
          {isMobileView && (
          <div className="w-full flex items-center justify-between bg-[#f1f1f1] border-b border-[#ddd] px-2 mt-1">
              <span className="text-[12px] text-xs text-black">In Play</span>

              <div className="flex items-center gap-2">
                <button
                   onClick={() => setShowBetsModal(true)}
                  className="text-[10px] font-bold text-white px-2 py-[2px]
                   bg-black  rounded-sm"
                >
                  BETS
                </button>

                <button
                  onClick={() => setShowScore(!showScore)}
                  className="w-[32px] h-[22px] flex items-center justify-center
                   bg-black text-white rounded-sm px-2 py-[1px] text-xs"
                >
                  <IoStatsChartSharp />
                </button>
              </div>
            </div>
          )}

          <EventScore showScore={showScore} />
          <SportEvent />
        </div>

        <MatchRulesModal />
      </div>

      <EventRightSidebar />
      <BetsModal show={showBetsModal} onClose={() => setShowBetsModal(false)} />
    </div>
  );
};

export default GameDetail;
