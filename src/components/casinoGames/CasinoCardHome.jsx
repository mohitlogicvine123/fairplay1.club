import { memo, useEffect } from "react";
import CardHome from "../casinocard/CardHome";
import { Link, useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { fetchCasinoGames } from "../../store/slices/casino/casinoSlice";
import { postAPIAuth } from "../../services/apiInstance";
import useIsMobileView from "../../hooks/useIsMobile";

const GAMES = [
  [
    { id: 'JIL-teenpattijoker', name: 'Teenpatti Joker', image: '/assets/playgames/CasinoJokerBet.webp' },
    { id: 'BTV-betonpoker', name: 'Bet on Poker', image: '/assets/playgames/casinoPoker.webp' },
    { id: 'EVO-lkcbrbdckjxajdol', name: 'Speed Roulette', image: '/assets/playgames/casinoFruitRace1.webp' },
  ],
  [
    { id: 'BTV-wheeloffortune', name: 'Wheel of Fortune', image: '/assets/playgames/wheelBetCasinoNew.webp' },
    { id: 'JIL-numberking', name: 'Number King', image: '/assets/playgames/casinoBetNumber.webp' },
    { id: 'BTV-diceduel', name: 'Dice Duel', image: '/assets/playgames/casinoliveDice.webp' },
  ],
  [
    { id: 'EVO-vipblackjackenespaol5', name: 'VIP Blackjack', image: '/assets/playgames/blackJackCasinoGame.webp' },
    { id: 'RTG-32cards', name: '32 Cards', image: '/assets/playgames/32casinoCards.webp' },
  ]
];


const highlightGameTypes = [
  "BTV-betonpoker",
  "BTV-6poker",
  "BTV-lucky7",
  "BTV-diceduel",
  "BTV-wheeloffortune"
];

const CasinoCardHome = () => {
  const { isMobileView } = useIsMobileView();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { providerGames } = useSelector((state) => state.casino);
  const allProviderGames = Object.values(providerGames).flat();

  const highlightGames = allProviderGames.filter((game) =>
    highlightGameTypes.some((type) => game?.id?.includes(type))
  );

  console.log(highlightGames, "sd22222xxxx");

  const activeMainTab = "BETGAMES";

  // useEffect(() => {
  //   dispatch(fetchCasinoGames(activeMainTab));
  // }, [activeMainTab]);

  useEffect(() => {
    if (highlightGames.length > 0) {
      localStorage.setItem("highlightGames", JSON.stringify(highlightGames));
    }
  }, [highlightGames]);

  const savedHighlightGames =
    JSON.parse(localStorage.getItem("highlightGames")) || [];

  const displayHighlightGames =
    savedHighlightGames.length > 0 ? savedHighlightGames : highlightGames;

  const handleClick = async (game) => {
    try {
      const res = await postAPIAuth("/singleGameAPI", {
        gameId: game.id
      });

      const launchURL = res?.data?.data?.url;
      if (!launchURL) {
        console.error("Launch URL missing for game:", game.name);
        return;
      }

      const encodedURL = encodeURIComponent(launchURL);
      navigate(`/casino-detail?launchURL=${encodedURL}`);
    } catch (error) {
      console.error("Error launching game:", error);
    }
  };

  return (
    <div className="pb-2.5 max-md:hidden">
      <div className="w-full flex items-start justify-between flex-row">

        {GAMES.map((chunk, chunkIndex) => (
          <div 
            key={`game-chunk-${chunkIndex}`}
            className="w-[33.23%] flex items-center flex-col relative"
          >
            {chunk.map((game) => (
              <Link 
                key={game?.id}
                className="group  w-full h-auto flex items-center flex-row bg-cover bg-no-repeat border border-[#333333] m-0 mt-0.5 mr-0.5 relative cursor-default bg-[center_top]"
                to={'#'}
              >
                <img src={game?.image} className="w-full max-w-full h-auto" />
                <div className="absolute bottom-0 left-0 right-0 bg-black/70 overflow-hidden w-full h-full scale-0 transition-all duration-500 ease-in group-hover:scale-100">
                  <div className="text-white text-xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center flex items-center justify-center">
                    <div className="transform skew-x-[340deg] ml-2.5 shadow-[rgba(0,0,0,0.25)_3px_5px_4px] transition-colors duration-100 ease-linear bg-[linear-gradient(94deg,#b6842d,#ebda8d_55%,#b7862f)]">
                      <button className="cursor-pointer w-20 text-center block no-underline py-2.5 px-0 text-sm transform -skew-x-[340deg] text-white uppercase bg-transparent border-none">
                        Play
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}

          </div>
        ))}

      </div>
    </div>
  );

  return (
    <div className="mt-2 mb-1 bg-pattern1 bg-cover">
      <div className="grid xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2 grid-cols-2 gap-0.5">

        {displayHighlightGames.length > 0 ? (
          displayHighlightGames.map((item) => (
            <div key={item._id}>
              <CardHome handleClick={handleClick} data={item} />
            </div>
          ))
        ) : (
          <div className="col-span-12 text-center font-bold">
            No Games Found
          </div>
        )}

      </div>
    </div>
  );
};

export default memo(CasinoCardHome);
