// MobileSidebar.jsx
import { useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ROUTE_CONST } from "../../constants/routeConstants";
import { selectSportData } from "../../store/selectors/selectors";
import { useSportPermissions } from "../../hooks/useSportPermissions";
import { showAuthPopup } from "../../store/slices/authPopupSlice/authPopupSlice";
import { showToast } from "../../components/toast/customToast";
import {  FaChevronDown } from "react-icons/fa";
import { selectUserDetails } from "../../store/selectors/selectors";

const SPORTS = [
  { name: "Cricket", eventTypeId: 4, icon: "assets/img/headericon/cricket.png", url: "/all-sports/4", count: 18 },
  { name: "Football", eventTypeId: 1, icon: "assets/img/headericon/football.png", url: "/all-sports/1", count: 59 },
  { name: "Tennis", eventTypeId: 2, icon: "assets/img/headericon/tennis.png", url: "/all-sports/2", count: 31 },
  { name: "Casino", eventTypeId: "casino", icon: "assets/img/headericon/casino.png", url: "/casino" },
  { name: "Horse Racing", eventTypeId: 7, icon: "assets/img/headericon/horse.png", url: "/all-sports/7", count: 26 },
  { name: "Greyhound Racing", eventTypeId: 4339, icon: "assets/img/headericon/greyhound.png", url: "/all-sports/4339", count: 75 },
  { name: "Binary", eventTypeId: 99990, icon: "assets/img/headericon/binary.png", url: "/all-sports/99990", count: 1 },
  { name: "Kabaddi", eventTypeId: 66, icon: "assets/img/headericon/kabaddi.png", url: "/all-sports/66", count: 0 },
  { name: "Politics", eventTypeId: 40, icon: "assets/img/headericon/politics.png", url: "/all-sports/40", count: 0 },
];

const MobileSidebar = ({ open, onClose }) => {
   const navigate = useNavigate();
  const dispatch = useDispatch();

  const [openSportId, setOpenSportId] = useState(null);
  const [openCompetitionId, setOpenCompetitionId] = useState(null);

  const isAuthenticated = useSelector((state) => !!state.user.token);
  const { isAllowed } = useSportPermissions();
  const userDetails = useSelector(selectUserDetails);


  const sportData = useSelector((state) =>
    openSportId ? selectSportData(state, openSportId) : []
  );

  /* ================= GROUP COMPETITIONS ================= */

  const competitionGroups = useMemo(() => {
    if (!sportData?.length) return [];

    const grouped = sportData.reduce((acc, event) => {
      const name =
        event.competitionName ||
        event.eventName?.split(" v ")[0] ||
        "Other";
      const id = event.competitionId || name;

      if (!acc[id]) {
        acc[id] = { competitionId: id, competitionName: name, events: [] };
      }
      acc[id].events.push(event);
      return acc;
    }, {});

    return Object.values(grouped);
  }, [sportData]);

  /* ================= HANDLERS ================= */

  const handleSportClick = (sport) => {
    if (sport.eventTypeId === "casino") {
      if (!isAuthenticated) {
        dispatch(showAuthPopup({ type: "login" }));
        return;
      }
      navigate(sport.url);
      return;
    }

    setOpenCompetitionId(null);
    setOpenSportId(
      openSportId === sport.eventTypeId ? null : sport.eventTypeId
    );

    navigate(sport.url);
  };

  const handleEventClick = (event) => {
    if (!isAuthenticated) {
      dispatch(showAuthPopup({ type: "login" }));
      return;
    }

    if (isAllowed(event.eventTypeId) && ![1, 2].includes(event.marketTypeStatus)) {
      navigate(`${ROUTE_CONST.GAME_DETAIL}/${event.eventTypeId}/${event.eventId}`);
    } else {
      showToast.error("Event Blocked. Please Contact Upline");
    }
  };

  return (
    <>
      {/* dark overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 lg:hidden ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* sliding panel */}
      <div
        className={`fixed top-0 left-0 z-50 py-2.5 px-4 h-full sm:w-3/5 w-[238px] flex flex-col bg-darkbg text-white 
        transform transition-transform duration-300 lg:hidden
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {isAuthenticated && (
          <div className="mx-5 my-4 border-b border-theme1 pb-1">
            <div className="bg-theme1 overflow-hidden flex items-center gap-4 w-full rounded-full">
              <img
                src="/assets/img/profile.png"
                className="size-[40px] rounded-full"
                alt="profile"
              />
              <div className="text-[11px] font-semibold text-white uppercase w-full textcen">
                {userDetails?.username ?? "john"}
              </div>
            </div>
          </div>
        )}
        {SPORTS.map((sport) => (
          <div key={sport.eventTypeId} className="border-b border-[#1f1f1f]">
            {/* SPORT ROW */}
            <div
              onClick={() => handleSportClick(sport)}
              className="flex items-center justify-between px-[5px] py-[13px] cursor-pointer border-b border-[#222]"
            >
              <div className="flex items-center gap-2.5">
                <img src={sport.icon} className="w-[18px]" alt={sport.name} />
                <span className="text-[13px] font-medium">{sport.name}</span>
              </div>

              <div className="flex items-center gap-2">
                {typeof sport.count === "number" && (
                  <span className="max-w-[18px] size-[18px] px-1.5 text-[9px] bg-theme1 rounded-full flex items-center justify-center">
                    {sport.count}
                  </span>
                )}
                <FaChevronDown
                  className={`text-white text-[12px] transition-all ease-in-out duration-300 ${
                    openSportId === sport.eventTypeId ? "rotate-[-180deg]" : ""
                  }`}
                />
              </div>
            </div>

            {/* COMPETITIONS */}
            {openSportId === sport.eventTypeId &&
              competitionGroups.map((competition) => (
                <div key={competition.competitionId} className="pl-3">
                  <div
                    onClick={() =>
                      setOpenCompetitionId(
                        openCompetitionId === competition.competitionId
                          ? null
                          : competition.competitionId
                      )
                    }
                    className="flex items-center justify-between px-[5px] py-[13px] cursor-pointer border-b border-[#222]"
                  >
                    <span className="text-[11px] font-medium">
                      {competition.competitionName}
                    </span>
                    <FaChevronDown
                      className={`text-white text-[12px] transition-all ease-in-out duration-300 ${
                        openCompetitionId === competition.competitionId
                          ? "rotate-[-180deg]"
                          : ""
                      }`}
                    />
                  </div>

                  {/* EVENTS */}
                  {openCompetitionId === competition.competitionId &&
                    competition.events.map((event) => (
                      <div
                        key={event.eventId}
                        onClick={() => handleEventClick(event)}
                        className="px-3"
                      >
                        <div className="flex items-center justify-between px-[5px] py-[13px] cursor-pointer border-b border-[#222] text-[11px] font-medium">
                          {event?.event?.name}
                        </div>
                      </div>
                    ))}
                </div>
              ))}
          </div>
        ))}
      </div>
    </>
  );
};

export default MobileSidebar;
