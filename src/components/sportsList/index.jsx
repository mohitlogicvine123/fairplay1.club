import { useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { showToast } from "../../components/toast/customToast";
import { FaChevronRight } from "react-icons/fa";
import { FiChevronRight } from "react-icons/fi";
import { FaCircleChevronLeft } from "react-icons/fa6";
import { ROUTE_CONST } from "../../constants/routeConstants";
import { selectSportData } from "../../store/selectors/selectors";
import { useSportPermissions } from "../../hooks/useSportPermissions";
import { showAuthPopup } from "../../store/slices/authPopupSlice/authPopupSlice";



const SPORTS = [
  { name: "Cricket",  eventTypeId: 4, icon: "assets/sportlist/cricket.svg", url: "/all-sports/4" },
  { name: "Football", eventTypeId: 1,icon: "assets/sportlist/football.svg", url: "/all-sports/1" },
  { name: "Tennis", eventTypeId: 2, icon: "assets/sportlist/tennis.svg", url: "/all-sports/2" },
  { name: "Politics", eventTypeId: 40, key: "politics", icon: "assets/sportlist/politics.svg", url: "/all-sports/40" },
  { name: "Casino", eventTypeId: "casino", icon: "assets/sportlist/casino.svg", url: "/casino", isExternal: true },
  { name: "Mac 88 Casino", eventTypeId: "mac-casino", icon: "assets/img/headericon/casino.png", url: "/mac-casino/MAC88/150000", isExternal: true },
  // { name: "Sports book", eventTypeId: "sports-book", icon: "assets/sportlist/sportsbook.svg", isExternal: true },
  { name: "Horse Racing", eventTypeId: 7, icon: "assets/sportlist/horseracing.svg", url: "/all-sports/7", isExternal: true },
  { name: "Greyhound Racing", eventTypeId: 4339, icon: "assets/sportlist/greyhound.svg", url: "/all-sports/4339" },
  { name: "Binary", eventTypeId: 99990, icon: "assets/sportlist/binary.svg", url: "/all-sports/99990" },
  { name: "Kabaddi", eventTypeId: 66, icon: "assets/sportlist/kabaddi.svg", url: "/all-sports/66" },
  { name: "Basketball", eventTypeId: 15, icon: "assets/sportlist/basketball.svg", url: "/all-sports/15" },
  { name: "Baseball", eventTypeId: 113, icon: "assets/sportlist/baseball.svg", url: "/all-sports/113 " },
  { name: "Table Tennis", eventTypeId: 8, icon: "assets/sportlist/tabletennis.svg", url: "/all-sports/8" },
  { name: "Volleyball", eventTypeId: 18, icon: "assets/sportlist/volleyball.svg", url: "/all-sports/18" },
  { name: "Ice Hockey", eventTypeId: 19, icon: "assets/sportlist/icehockey.svg", url: "/all-sports/19" },
  { name: "Rugby", eventTypeId: 103, icon: "assets/sportlist/rugby.svg", url: "/all-sports/103 " },
  { name: "Mixed Martial Arts", eventTypeId: 3, icon: "assets/sportlist/mixedmartial.svg", url: "/all-sports/3" },
  { name: "Darts", eventTypeId: 115, icon: "assets/sportlist/darts.svg", url: "/all-sports/115" },
  { name: "Futsal", eventTypeId: 9, icon: "assets/sportlist/futsal.svg", url: "/all-sports/9" },
];



export default function SportsList() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [viewLevel, setViewLevel] = useState(null); // null, 'competitions', 'events'
  const [selectedSport, setSelectedSport] = useState(null);
  const [selectedCompetition, setSelectedCompetition] = useState(null);
  const isAuthenticated = useSelector(state => !!state.user.token);
  const { isAllowed } = useSportPermissions();
  const sportData = useSelector(state => 
    selectedSport ? selectSportData(state, selectedSport.eventTypeId) : []
  );



  const competitionGroups = useMemo(() => {
    if (!sportData || sportData.length === 0) return [];

    const grouped = sportData.reduce((acc, event) => {
      const competitionName = event.competitionName || event.eventName?.split(' v ')[0] || 'Other';
      const competitionId = event.competitionId || competitionName;

      if (!acc[competitionId]) {
        acc[competitionId] = {
          competitionId,
          competitionName,
          events: [],
        };
      }

      acc[competitionId].events.push(event);
      return acc;
    }, {});

    return Object.values(grouped).sort((a, b) => 
      a.competitionName.localeCompare(b.competitionName)
    );
  }, [sportData]);

  const handleSportClick = (sport) => {
    //TEMPORARY START
    if(sport.name == 'Mac 88 Casino') {
      if(isAuthenticated) {
        navigate(sport.url);
      } else {
        dispatch(showAuthPopup({ type: 'login' }));
      }
      return;
    }
    //TEMPORARY END




    setSelectedSport(sport);
    setViewLevel('competitions');

    if (sport.isExternal) {
      navigate(sport.url);
      return;
    }

    setSelectedSport(sport);
    setViewLevel('competitions');
    navigate(sport.url);
  };

  const handleCompetitionClick = (competition) => {
    setSelectedCompetition(competition);
    setViewLevel('events');
  };

  const handleEventClick = (event) => {
    if(isAuthenticated) {
      if(isAllowed(event.eventTypeId) && ![1, 2].some(status => status == event.marketTypeStatus)) {
        navigate(`${ROUTE_CONST.GAME_DETAIL}/${event.eventTypeId}/${event.eventId}`);
        setViewLevel(null);
        setSelectedSport(null);
        setSelectedCompetition(null);
      } else {
        showToast.error('Event Blocked. Please Contact Upline');
      }
    } else {
      dispatch(showAuthPopup({ type: 'login' }));
    }
  };

  const handleBack = () => {
    if (viewLevel === 'events') {
      setViewLevel('competitions');
      setSelectedCompetition(null);
    } else if (viewLevel === 'competitions') {
      setViewLevel(null);
      setSelectedSport(null);
    }
  };

  return (
    <div className="relative h-full bg-white overflow-hidden">

      {/* Level 1: SPORTS LIST */}
      <div className={`absolute inset-0 bg-white transition-transform pl-2 duration-500 overflow-y-auto 
        ${viewLevel === null ? "translate-x-0" : "-translate-x-full"}`}>

        {SPORTS.map((sport) => (
          <div
            key={sport.eventTypeId}
            onClick={() => {handleSportClick(sport)}}
            className="flex items-center justify-between px-4 py-2.5 cursor-pointer border-b hover:bg-gray-100 transition-all ease-in-out duration-300 hover:scale-[1.1]"
          >
            <div className="flex items-center gap-2.5">
              <img src={sport.icon} className="h-[20px]" alt={sport.name} />
              <span className="text-[14px] font-bold">{sport.name}</span>
            </div>
            <span className="text-gray-300"><FiChevronRight /></span>
          </div>
        ))}
      </div>

      {/* Level 2: COMPETITIONS LIST */}
      <div className={`absolute inset-0 bg-white transition-transform duration-500 overflow-y-auto 
        ${
          viewLevel === 'competitions' ? "translate-x-0" : 
          viewLevel === 'events' ? "-translate-x-full" : "translate-x-full"
        }`}
      >
        <div className="bg-gradient-gold py-2 px-3 flex items-center gap-2 text-white text-[12px] font-semibold sticky top-0 z-10">
          <button onClick={() => {handleBack()}}>
            <span className="text-white text-[15px] font-bold"><FaCircleChevronLeft /></span>
          </button>
          Previous
        </div>

        <div className="px-3 py-1.5 font-semibold text-[12px] border-b bg-gray-200 sticky top-[34px] z-10">
          {selectedSport?.name}
        </div>

        <div>
          {(competitionGroups?.length > 0)?
            competitionGroups.map((competition) => (
              <div
                key={competition?.competitionId}
                className="flex items-center justify-between px-3 py-1.5 border-b hover:bg-gray-100 cursor-pointer transition-all ease-in-out duration-300 hover:scale-[1.1]"
                onClick={() => {handleCompetitionClick(competition)}}
              >
                <span className="text-sm font-semibold">{competition?.competitionName}</span>
                <span className="text-gray-400 text-xs"><FaChevronRight /></span>
              </div>
            ))
            : null
          }
        </div>
      </div>

      {/* Level 3: EVENTS LIST */}
      <div
        className={`absolute inset-0 bg-white transition-transform duration-500 overflow-y-auto ${
          viewLevel === 'events' ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="bg-gradient-gold py-2 px-3 flex items-center gap-2 text-white text-[12px] font-semibold sticky top-0 z-10">
          <button onClick={() => {handleBack()}}>
            <span className="text-white text-[15px] font-bold"><FaCircleChevronLeft /></span>
          </button>
          Previous
        </div>

        <div className="px-3 py-1.5 font-semibold text-[12px] border-b bg-gray-200 sticky top-[38px] z-10">
          {selectedCompetition?.competitionName}
        </div>

        <div>
          {selectedCompetition?.events.length > 0 ?  (
            selectedCompetition?.events.map((event) => (
              <div
                key={event?._id || event?.eventId}
                className="flex items-center justify-between px-3 py-1.5 border-b hover:bg-gray-100 cursor-pointer transition-all ease-in-out duration-300 hover:scale-[1.1]"
                onClick={() => handleEventClick(event)}
              >
                <span className="text-sm font-semibold">{event?.event?.name}</span>
                <span className="text-gray-400 text-xs"><FaChevronRight /></span>
              </div>
            ))
          ) : null}
        </div>
      </div>

    </div>
  );
}

