import { useEffect, useState, useMemo } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import SportBox from "../sportBox";
import { api, apiAUTH } from "../../services/axiosInstance";
import { setSportData } from "../../store/slices/homeSportsSlice/homeSportsSlice";
import { selectSportData, selectInPlayEvents } from "../../store/selectors/selectors";
import { useSportPermissions } from "../../hooks/useSportPermissions";
import { SPORT_CONFIG, DEFAULT_SPORTS } from "../../constants/sportsConfig";
import useIsMobileView from "../../hooks/useIsMobile";
import AppLoading from "../ui/Loadings/AppLoading";
import OtherSports from "../otherSports";

const mapApiToStaticFormat = (apiData) => {
  let runners = apiData.marketBook?.runners || [];

  if (runners.length === 2) {
    runners = [
      runners[0],
      {
        runnerName: "—",
        availableToBack: { price: 0, size: 0 },
        availableToLay: { price: 0, size: 0 },
      },
      runners[1],
    ];
  }

  return {
    _id: apiData._id,
    eventId: apiData.eventId,
    eventTypeId: Number(apiData.eventTypeId),
    event: {
      name: apiData.eventName,
      openDate: apiData.openDate,
    },
    inPlay: apiData.marketBook?.inplay,
    fancy: apiData?.fancy,
    bm: apiData?.bm,
    tv_status: apiData?.tv_status,
    marketTypeStatus: apiData?.marketTypeStatus,
    competitionName: apiData?.otherCompName || apiData?.competitionName,
    competitionId: apiData?.competitionId,
    market: runners.map((r) => ({
      ex: {
        availableToBack: { price: Number(r.availableToBack?.price || 0), size: Number(r.availableToBack?.size || 0) },
        availableToLay: { price: Number(r.availableToLay?.price || 0), size: Number(r.availableToBack?.size || 0) },
      },
    })),
  };
};

// --------------------------------------------
// Extracted OUTSIDE to respect React Hook Rules
// --------------------------------------------
const SportDataComponent = ({ eventTypeId, isHome, isMobileView, token, isAllowed }) => {
  const config = SPORT_CONFIG[eventTypeId];
  if (!config) return null;

  const sportData = useSelector((state) => selectSportData(state, eventTypeId));
  const displayData = isHome ? sportData.filter((e) => e.inPlay) : sportData;

  if (!displayData.length) return null;

  return (
    <SportBox
      title={config.name}
      icon={config.icon}
      gameData={displayData}
      isMobileView={isMobileView}
      isAuthenticated={!!token}
      isAllowed={isAllowed}
    />
  );
};

const HighLight = () => {
  const { isMobileView } = useIsMobileView();
  const [loading, setLoading] = useState(false);
  const { sportId } = useParams();
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.user);
  const { isAllowed } = useSportPermissions();
  const inPlayEvents = useSelector(selectInPlayEvents);
  const isHome = !sportId;

  const sportsToShow = useMemo(() => {
    return sportId ? [Number(sportId)] : DEFAULT_SPORTS;
  }, [sportId]);

  const loadMarkets = async () => {
    try {
      setLoading(true);
      const endpoint = token ? "/getHomeMarketsAPI" : "/getFreeHomeMarketsAPI";
      const axiosInstance = token ? apiAUTH : api;

      const payload = { eventTypeId: sportsToShow };
      const response = await axiosInstance.post(endpoint, payload);
      const list = response.data?.data || [];

      // Group by eventTypeId
      const groupedByEventType = list.reduce((acc, item) => {
        const eventTypeId = Number(item.eventTypeId);
        if (!acc[eventTypeId]) acc[eventTypeId] = [];
        acc[eventTypeId].push(mapApiToStaticFormat(item));
        return acc;
      }, {});

      Object.entries(groupedByEventType).forEach(([eventTypeId, data]) => {
        dispatch(setSportData({ eventTypeId: Number(eventTypeId), data }));
      });
    } catch (error) {
      console.error("API ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (sportsToShow.includes(4339) || sportsToShow.includes(7)) return;
    loadMarkets();
  }, [token, sportsToShow]);

  return (
      <>
      {!isMobileView && (
        <div className="font-semibold text-[16px] flex gap-1 my-[1.3rem] items-center">
          <img className="w-[22px] h-[22px]" src="assets/img/inplay.png" alt="" />
          {isHome ? "INPLAY" : "Exchange Games"}
        </div>
      )}

      <div className="mt-1 max-xl:max-h-[auto] max-xl:overflow-y-auto">
        {(sportId==4339 || sportId==7)?
          <OtherSports 
            title={SPORT_CONFIG[sportId]?.name}
            icon={SPORT_CONFIG[sportId]?.icon}
            isMobileView={isMobileView}
            isAuthenticated={!!token}
            isAllowed={(id) => isAllowed(id)} 
          />
          :
          (loading)? 
            <div className="h-[500px]">
              <AppLoading />
            </div>
          : 
          (isMobileView && isHome)? (
            inPlayEvents.length > 0 && (
              <SportBox
                title="INPLAY"
                icon="assets/playgames/tennis.png"
                gameData={inPlayEvents}
                isMobileView={true}
                isAuthenticated={!!token}
                isAllowed={(id) => isAllowed(id)}
              />
            )
          )
          :
          sportsToShow.map((eventTypeId) => {
            const config = SPORT_CONFIG[eventTypeId];
            if (!config) return null;
            
            const SportDataComponent = () => {
              const sportData = useSelector(state => 
                selectSportData(state, eventTypeId)
              );
              
              const displayData = isHome 
                ? sportData.filter(e => e.inPlay) 
                : sportData;

              return (
                <SportBox
                  key={eventTypeId}
                  title={config.name}
                  icon={config.icon}
                  gameData={displayData}
                  isMobileView={isMobileView}
                  isAuthenticated={!!token}
                  isAllowed={(id) => isAllowed(id)}
                />
              );
            };

            return <SportDataComponent key={`homeMarket-${eventTypeId}`} />;
          })
        }
      </div>
    </>
  );
};

export default HighLight;
