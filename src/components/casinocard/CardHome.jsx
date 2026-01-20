import { memo } from "react";
import { useNavigate } from "react-router-dom";

const imageMap = {
  "Wheel of Fortune": "/assets/playgames/CasinoJokerBet.webp",
  "Lucky 7": "/assets/playgames/wheelBetCasinoNew.webp",
  "Dice Duel": "/assets/playgames/blackJackCasinoGame.webp",
  "Bet on Poker": "/assets/playgames/casinoPoker.webp",
  "6+ Poker": "/assets/playgames/casinoBetNumber.webp",
  "Teenpatti One Day": "/assets/playgames/CasinoJokerBet.webp",
  "Trio": "/assets/playgames/CasinoJokerBet.webp",
  "Super Over": "/assets/playgames/CasinoJokerBet.webp",
};

const CardHome = ({ data, handleClick }) => {
  const { name } = data || {};
  const staticImage = imageMap[name] || "/assets/img/default-game.webp";

  return (
    <div
      className="
        relative overflow-hidden  cursor-pointer 
        group transition-all duration-300
      "
      onClick={() => handleClick(data)}
    >
      {/* Background Image */}
      <img
        src={staticImage}
        alt={name}
        className="
          w-full h-[290px] object-cover 
          
        "
      />

      {/* Dark Overlay */}
      <div
        className="
          absolute inset-0 
          bg-black bg-opacity-60
          scale-0 group-hover:scale-100
          transition-all duration-700
        "
      />

      {/* Game Title */}
      <div className="absolute hidden bottom-5 left-0 w-full text-center">
        <span
          className="
            text-white font-extrabold uppercase tracking-wide
            text-[26px] drop-shadow-xl
            transition-all duration-500
            group-hover:opacity-0
          "
        >
          {data.name}
        </span>
      </div>

      {/* PLAY BUTTON */}
      <div
        class="
          absolute inset-0 flex items-center justify-center
          scale-0 group-hover:scale-100
          transition-all duration-500
        "
      >
        <div className="bg-gradient-gold -skew-x-12">
          <button class="text-white text-sm uppercase px-6 py-2 shadow-lg transition-all duration-500 skew-x-12">
            PLAY
          </button>
        </div>

      </div>


    </div>
  );
};

export default memo(CardHome);