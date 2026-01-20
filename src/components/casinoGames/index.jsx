import { memo } from "react";
import CasinoCard from "../casinocard";

const staticGames = [
  "Dragon Tiger",
  "Lucky 7",
  "Baccarat",
  "Roulette",
  "Andar Bahar",
  "Teenpatti One Day",
  "Trio",
  "Super Over",
];

const CasinoGames = () => {

  const filteredGames = staticGames.map((name, index) => ({
    _id: index,
    name,
  }));

  return (
    <div className="mt-2 mb-1 bg-pattern1 bg-cover">
      <div className="bg-theme2 mb-[2px] py-[3px] px-[10px] font-semibold uppercase">
        <span className="gameheading inline-block">New Launch</span>
      </div>

      <div className="grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2 grid-cols-2 gap-0.5">
        {filteredGames.length > 0 ? (
          filteredGames.map((item) => (
            <div key={item._id}>
              <CasinoCard data={item} />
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

export default memo(CasinoGames);
