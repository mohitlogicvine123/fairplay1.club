// GameDetail.jsx
import { useEffect, useState, useRef } from "react";
import MatchRulesModal from "../../components/matchRulesModal/MatchRulesModal";
import OddsSection from "./components/OddsSection";
import OpenBets from "../../components/openBets";
import ChangePasswordModal from "../../components/changePasswordModal/changePasswordModal";
import PlaceBet from "../../components/placeBet/PlaceBet";
import MobileStream from "./components/MobileStream";
import SidebarHeading from "./components/SidebarHeading";
import SetBetValueModal from "../setting/SetBetValueModal";
import { useDispatch, useSelector } from "react-redux";
import BookmakerSection from "./components/BookmakerSection";
import { IoArrowBackCircleSharp } from "react-icons/io5";
import TossSection from "./components/TossSection";
import WinMatchSection from "./components/WinMatch";
import FancySection from "./components/FancySection";
import TiedMatch from "./components/TiedMatch";
import { getMarketById } from "../../store/slices/marketSlice/marketSlice";
import { useNavigate, useParams } from "react-router";
import { formatDateTime } from "../../constants/dateFormater";
import { socket } from "../../services/socket";
import { fetchBets } from "../../store/slices/openBets/openBets";
import OtherSportsDetails from "./components/OtherSportsDetails";
import { fetchMarketData } from "../../store/slices/otherSportsMarket/otherSportsMarket";
import HeaderSearch from "../../components/header/HeaderSearch";

// ---------------------------
// Initial Bet Slip State
// ---------------------------
const initialBetData = {
  stake: 0,
  odds: "",
  betType: "",
  selectionId: "",
  teamName: "",
};

const GameDetail = () => {
  const { setValueModal } = useSelector((state) => state.modal);
  const { data } = useSelector((state) => state.market);
  const navigate = useNavigate()
  const { data: marketData } = useSelector((state) => state.otherSportsMarket);
  const userDetails = data?.userSetting;

  const dispatch = useDispatch();
  const { eventId, eventTypeId } = useParams();
  const [showScore, setShowScore] = useState(false);

  const [showPlaceBet, setShowPlaceBet] = useState(false);
  const [activeSelectionId, setActiveSelectionId] = useState(null);
  const [betData, setBetData] = useState(initialBetData);

  const [livePulseData, setLivePulseData] = useState({
    matchOdds: null,
    bookmaker: null,
    fancy: null,
    tied: null,
    toss: null,
  });

  const [matchedBets, setMatchedBets] = useState([]);

  const {
    data: betsData,
  } = useSelector((state) => state.openBets);

  useEffect(() => {
    if (!eventTypeId) return;

    const interval = setInterval(() => {
      dispatch(
        fetchBets({
          deleted: false,
          result: "ACTIVE",
          eventTypeId,
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, [eventTypeId, dispatch]);

  useEffect(() => {
    if (betsData && Array.isArray(betsData)) {
      const formatted = betsData.map((item) => ({
        ...item,
        betType: item.type,
        odds: item.userRate,
        amount: item.stake,
        createdAt: item.placedTime,
      }));

      setMatchedBets(formatted);
    }
  }, [data]);
  const isGreyhound = Number(eventTypeId) === 4339;

  // ✔ GREYHOUND SOCKET SETUP
  useEffect(() => {
    if (!eventId) return;

    const token = localStorage.getItem("authToken") || "";

    // JOIN ONLY USING MARKET ID
    socket.emit("add-to-room-greyhound", {
      token,
      marketId: String(eventId),
    });

    const channel = `event-pulse-${eventId}`;

    const handlePulse = (rawPulse) => {
      console.log("🐕 GREYHOUND PULSE:", rawPulse);

      const pulse = rawPulse[1]; // VERY IMPORTANT

      setLivePulseData({
        greyhoundMatchOdds: pulse?.[0]?.[0] ?? null,
        bookmaker: pulse?.[1]?.[0] ?? null,
        fancy: Array.isArray(pulse?.[3]) ? pulse[3] : [],
        toss: pulse?.[4]?.[0] ?? null,
        tied: pulse?.[5]?.[0] ?? null,
      });
    };

    socket.on(channel, handlePulse);

    return () => {
      socket.emit("remove-from-room-greyhound", {
        token,
        marketId: String(eventId),
      });

      socket.off(channel, handlePulse);
    };
  }, [eventId]);

  const extractBackLay = (obj) => {
    if (!obj)
      return [
        { price: "0", size: "0" },
        { price: "0", size: "0" },
        { price: "0", size: "0" },
      ];

    return [
      { price: obj.price ?? obj.oprice ?? "0", size: obj.size ?? "0" },
      { price: obj.price1 ?? obj.oprice1 ?? "0", size: obj.size1 ?? "0" },
      { price: obj.price2 ?? obj.oprice2 ?? "0", size: obj.size2 ?? "0" },
    ];
  };
  const formatBetDelayData = (data) => {
    return {
      matchoddsBetDelay: data?.oddsBetDelay || 5,
      soccerBetDelay: data?.soccerBetDelay || 5,
      tennisBetDelay: data?.tennisBetDelay || 5,
      bookmakerBetDelay: data?.bookmakerBetDelay || 5,
      fancyBetDelay: data?.fancyBetDelay || 5,
      ballbyballBetDelay: data?.ballbyballBetDelay || 5,
      virtualBetDelay: data?.virtualBetDelay || 5,
    };
  };

  const formatMinMaxAll = (data) => {
    return {
      fancyMinLimit: data?.fancyMinLimit || "1",
      fancyMaxLimit: data?.fancyMaxLimit || "100000",
      oddsMinLimit: data?.oddsMinLimit || "1",
      oddsMaxLimit: data?.oddsMaxLimit || "100000",
      bookmakerMinLimit: data?.bookmakerMinLimit || "100",
      bookmakerMaxLimit: data?.bookmakerMaxLimit || "2000000",
      sfancyMinLimit: data?.sfancyMinLimit || "100",
      sfancyMaxLimit: data?.sfancyMaxLimit || "50000",
      soddsMinLimit: data?.soddsMinLimit || "100",
      soddsMaxLimit: data?.soddsMaxLimit || "50000",
      sbookmakerMinLimit: data?.sbookmakerMinLimit || "100",
      sbookmakerMaxLimit: data?.sbookmakerMaxLimit || "50000",
      tfancyMinLimit: data?.tfancyMinLimit || "100",
      tfancyMaxLimit: data?.tfancyMaxLimit || "50000",
      toddsMinLimit: data?.toddsMinLimit || "100",
      toddsMaxLimit: data?.toddsMaxLimit || "50000",
      tbookmakerMinLimit: data?.tbookmakerMinLimit || "100",
      tbookmakerMaxLimit: data?.tbookmakerMaxLimit || "50000",
      tossMaxLimit: data?.tossMaxLimit || "100",
      tossMinLimit: data?.tossMinLimit || "25000",
    };
  };
  const userSetting = data?.userSetting || {};

  const betDelays = formatBetDelayData(userSetting);
  const minMax = formatMinMaxAll(userSetting);

  // ---------------------------
  // JOIN SOCKET ROOM + LISTEN
  // ---------------------------
  useEffect(() => {
    if (!eventId) return;

    const token = localStorage.getItem("authToken") || "";

    socket.emit("add-to-room", { token, eventId });
    console.log("JOINED ROOM:", eventId);

    const handlePulse = (pulse) => {
      console.log("LIVE SOCKET DATA:", pulse);

      if (!Array.isArray(pulse)) return;

      setLivePulseData({
        matchOdds: pulse[0]?.[0] ?? null, // correct
        bookmaker: pulse[1]?.[0] ?? null, // correct
        fancy: Array.isArray(pulse[3]) ? pulse[3] : [], // fancy array-of-arrays
        toss: pulse[4]?.[0] ?? null, // correct
        tied: pulse[5]?.[0] ?? null, // correct
      });
    };

    socket.on(`event-pulse-${eventId}`, handlePulse);

    return () => {
      socket.emit("remove-from-room", { token, eventId });
      socket.off(`event-pulse-${eventId}`, handlePulse);
      console.log("LEFT ROOM:", eventId);
    };
  }, [eventId]);

  // MERGE API + SOCKET DATA

  const findMarket = (name) =>
    (data?.response ?? []).find((m) => m?.marketName === name) || null;

  let matchBookmaker = findMarket("Bookmaker");
  let matchOdds = findMarket("Match Odds");
  let matchToss = findMarket("Toss");
  let matchTied = findMarket("Tied Match");
  let matchFancy = Array.isArray(data?.response[3])
    ? data.response[3].flat()
    : [];

  // ---------------------------
  // MERGE SOCKET DATA
  // ---------------------------
  const mergeMarket = (apiData, pulseData) => {
    if (!apiData || !pulseData) return apiData;

    return {
      ...apiData,
      ...pulseData,
      marketBook: {
        ...apiData?.marketBook,
        ...pulseData?.marketBook,
      },
    };
  };

  matchBookmaker = mergeMarket(matchBookmaker || livePulseData.bookmaker);
  matchOdds = mergeMarket(matchOdds, livePulseData.matchOdds);

  // These DO NOT contain marketBook so no mergeMarket:
  if (livePulseData.fancy) matchFancy = livePulseData.fancy;
  if (livePulseData.toss) matchToss = livePulseData.toss;
  if (livePulseData.tied) matchTied = livePulseData.tied;

  {
    matchOdds, matchBookmaker, matchFancy, matchToss, matchTied;
  }

  const mapMarketRunners = (market) => {
    if (!market?.marketBook?.runners) return [];

    return market.marketBook.runners.map((runner) => {
      const info = market?.runners?.find(
        (r) => r.selectionId === runner.selectionId
      );

      return {
        //-------------------------------
        // IDENTIFIERS (required for API)
        //-------------------------------
        selectionId: runner.selectionId,
        runnerName: info?.runnerName ?? runner.runnerName ?? "0",

        marketId: market.marketId,
        marketName: market.marketName,
        marketType: market.marketType,

        eventId: market.eventId,
        eventName: market.eventName,
        eventTypeId: market.eventTypeId,

        //-------------------------------
        // LIMITS
        //-------------------------------
        minlimit: market?.minlimit ?? 0,
        maxlimit: market?.maxlimit ?? 0,
        deleted: market?.deleted ?? false,

        //-------------------------------
        // UI SUPPORT FIELDS
        //-------------------------------
        logo: info?.logo ?? runner.logo ?? null,
        status: runner.status,

        //-------------------------------
        // BACK / LAY PRICES
        //-------------------------------
        ex: {
          availableToBack: extractBackLay(runner.availableToBack),
          availableToLay: extractBackLay(runner.availableToLay),
        },

        //-------------------------------
        // ORIGINAL RAW DATA
        //-------------------------------
        rawRunner: runner,
        rawMarket: market,
      };
    });
  };

  const oddsData = mapMarketRunners(matchOdds);
  console.log(oddsData, "asdsaccxxzxx");

  const bookmakerData = mapMarketRunners(matchBookmaker);
  const tiedData = mapMarketRunners(matchTied);
  const tossMatch = mapMarketRunners(matchToss);

  let fancyRaw = livePulseData.fancy || [];

  if (!Array.isArray(fancyRaw)) fancyRaw = [];
  if (Array.isArray(fancyRaw[0])) fancyRaw = fancyRaw;

  const fancyIndexCategory = {
    0: "SESSIONS",
    1: null,
    2: null,
    3: "W/P MARKET",
    4: "KHADDA",
    5: "ODD/EVEN",
    6: "METER",
  };

  let fancyData = [];

  fancyRaw.forEach((group, index) => {
    if (!Array.isArray(group)) return;

    const baseCategory = fancyIndexCategory[index];

    group.forEach((item, i) => {
      const fancyName = item.fancyName?.toLowerCase();

      // override by fancyName if needed
      let category = baseCategory;

      if (fancyName === "normal") category = "SESSIONS";
      if (fancyName === "fancy1") category = "W/P MARKET";
      if (fancyName === "khadda") category = "KHADDA";
      if (fancyName === "oddeven") category = "ODD/EVEN";
      if (fancyName === "meter") category = "METER";

      fancyData.push({
        id: item.marketId || index,
        selectionId: item.marketId,
        marketName: item.marketName,
        title: item.marketName || item.runnerName || "Fancy Market",
        category,
        no: {
          price: item.marketBook?.availableToLay?.price ?? "—",
          size: item.marketBook?.availableToLay?.size ?? "—",
        },
        yes: {
          price: item.marketBook?.availableToBack?.price ?? "—",
          size: item.marketBook?.availableToBack?.size ?? "—",
        },
        raw: item,
      });
    });
  });

  const greyHoundOddsData = mapMarketRunners(livePulseData.matchOdds);
  console.log(greyHoundOddsData, "sdsd2323");

  const handleCancelPlaceBet = () => {
    setBetData(initialBetData);
    setActiveSelectionId(null);
    setShowPlaceBet(false);
  };

  const canUserViewMarket = (market, userDetails, isFancy = false) => {
    return !(
      !isFancy &&
      (market?.marketType === "MATCH_ODDS"
        ? market?.techadmins?.includes(userDetails?.techadminId) ||
        !market?.siteadminmatchoddsstatus
        : market?.techadmins?.includes(userDetails?.techadminId))
    );
  };

  if (!canUserViewMarket(matchOdds, userDetails)) return null;

  const matchHeader = livePulseData.matchOdds;

  return (
    <>
      <div className="flex gap-3">
        <div className="xl:w-[70%] w-full">
          <div className="pb-2">
            <div className="w-[90%] px-2 lg:hidden text-center text-sm uppercase bg-gradient-gold font-medium py-2 mx-auto relative before:content-[''] before:w-[20px] before:h-full before:absolute before:-right-[10px] before:top-0 before:skew-[339deg] before:bg-[linear-gradient(94deg,_transparent,_#b6842d,_#ebda8d_55%,_#b7862f)] before:skew-x-[-339deg] after:content-[''] after:w-[20px] after:h-full after:absolute after:-left-[10px] after:top-0 after:-skew-[339deg] after:bg-[linear-gradient(94deg,_transparent,_#b6842d,_#ebda8d_55%,_#b7862f)] after:skew-x-[339deg]">
              {matchHeader?.eventName || "-"}
            </div>
            <div className="xl:bg-[#dedddd] mx-auto mb-1 text-black flex gap-2 items-center px-2 py-1.5">

              <IoArrowBackCircleSharp
                onClick={(e) => {
                  e.stopPropagation();
                  navigate("/dashboard");
                }}
                className="w-[20px] h-[20px]"
              />


              {/* Match Name */}
              <div className="text-[14px] font-semibold">
                {matchHeader?.eventName || "-"}
              </div>

              {/* Match Time */}
              <div className="text-[12px] ml-auto">
                {formatDateTime(matchHeader?.openDate)}
              </div>

              <button
                onClick={() => setShowScore(!showScore)}
                className="ml-2 flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white text-[11px] px-3 py-1 rounded-full"
              >
                👁 Score
              </button>
            </div>
            {showScore && matchHeader?.score && (
              <div className="w-full h-[16vh] bg-black p-1 rounded-md mb-1">
                <iframe
                  src={matchHeader.score}
                  className="w-full h-[300px] rounded"
                  title="Live Score"
                ></iframe>
              </div>
            )}

            {/* OtherSports */}
            {greyHoundOddsData.length > 0 && (
              <OtherSportsDetails
                oddsData={greyHoundOddsData}
                showPlaceBet={showPlaceBet}
                userDetails={userDetails}
                betData={betData}
                setBetData={(data) => {
                  setBetData(data);
                  setShowPlaceBet(true);
                }}
                activeSelectionId={activeSelectionId}
                setActiveSelectionId={setActiveSelectionId}
                onCancel={handleCancelPlaceBet}
                min={minMax.oddsMinLimit}
                betDelays={betDelays.matchoddsBetDelay}
                max={minMax.oddsMaxLimit}
                matchedBets={matchedBets}
              />
            )}
            {/* MATCH ODDS */}
            {oddsData.length > 0 && (
              <OddsSection
                oddsData={oddsData}
                showPlaceBet={showPlaceBet}
                userDetails={userDetails}
                betData={betData}
                setBetData={(data) => {
                  setBetData(data);

                  // Block PlaceBet if odds = 0
                  if (Number(data.odds) > 0) {
                    setShowPlaceBet(true);
                  }
                }}

                activeSelectionId={activeSelectionId}
                setActiveSelectionId={setActiveSelectionId}
                onCancel={handleCancelPlaceBet}
                min={minMax.oddsMinLimit}
                betDelays={betDelays.matchoddsBetDelay}
                max={minMax.oddsMaxLimit}
                matchedBets={matchedBets}
              />
            )}

            {/* bookamkerr */}
            {bookmakerData.length > 0 && (
              <BookmakerSection
                bookmakerData={bookmakerData}
                showPlaceBet={showPlaceBet}
                betData={betData}
                setBetData={(data) => {
                  setBetData(data);

                  // Block PlaceBet if odds = 0
                  if (Number(data.odds) > 0) {
                    setShowPlaceBet(true);
                  }
                }}

                activeSelectionId={activeSelectionId}
                setActiveSelectionId={setActiveSelectionId}
                onCancel={handleCancelPlaceBet}
                min={minMax.bookmakerMinLimit}
                max={minMax.bookmakerMaxLimit}
                betDelays={betDelays.bookmakerBetDelay}
                matchedBets={matchedBets}
              />
            )}

            {/* tossmarket */}
            {tossMatch.length > 0 && (
              <TossSection
                tossMatch={tossMatch}
                showPlaceBet={showPlaceBet}
                min={minMax.tossMinLimit}
                max={minMax.tossMaxLimit}
                betData={betData}
                setBetData={(data) => {
                  setBetData(data);

                  // Block PlaceBet if odds = 0
                  if (Number(data.odds) > 0) {
                    setShowPlaceBet(true);
                  }
                }}

                activeSelectionId={activeSelectionId}
                setActiveSelectionId={setActiveSelectionId}
                onCancel={handleCancelPlaceBet}
                // betDelays={tossbe}
                //  betDelays={betDelays.bookmakerBetDelay}
                matchedBets={matchedBets}
              />
            )}

            {/* <WinMatchSection /> */}
            {fancyData.length > 0 && (
              <FancySection
                fancyData={fancyData}
                showPlaceBet={showPlaceBet}
                betData={betData}
                setBetData={(data) => {
                  setBetData(data);

                  // Block PlaceBet if odds = 0
                  if (Number(data.odds) > 0) {
                    setShowPlaceBet(true);
                  }
                }}

                activeSelectionId={activeSelectionId}
                setActiveSelectionId={setActiveSelectionId}
                min={minMax.fancyMinLimit}
                max={minMax.fancyMaxLimit}
                onCancel={handleCancelPlaceBet}
                matchedBets={matchedBets}
              />
            )}

            {/* tied amrket */}
            {tiedData.length > 0 && (
              <TiedMatch
                tiedData={tiedData}
                showPlaceBet={showPlaceBet}
                betData={betData}
                setBetData={(data) => {
                  setBetData(data);

                  // Block PlaceBet if odds = 0
                  if (Number(data.odds) > 0) {
                    setShowPlaceBet(true);
                  }
                }}

                activeSelectionId={activeSelectionId}
                setActiveSelectionId={setActiveSelectionId}
                onCancel={handleCancelPlaceBet}
              />
            )}
          </div>

          <MatchRulesModal />
          {/* <ChangePasswordModal /> */}
        </div>

        {/* RIGHT SIDE BET SLIP */}
        <div className="rightSidebar xl:flex flex-col gap-4 hidden w-[30%]">
          <SidebarHeading />
          <MobileStream data={matchOdds} />

          {showPlaceBet && (
            <PlaceBet
              betData={betData}
              setBetData={setBetData}
              onCancel={handleCancelPlaceBet}
            />
          )}

          <OpenBets matchedBets={matchedBets} betData={betData} />
        </div>
      </div>

      {setValueModal && <SetBetValueModal />}
    </>
  );
};

export default GameDetail;
