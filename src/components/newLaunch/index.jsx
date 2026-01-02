import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Modules
import { Autoplay, Pagination } from "swiper/modules";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { CASINO_URL } from "../../services/axiosInstance";

const NewLaunch = () => {
  const cardData = [
    { id: 1, title: "Premium Cricket", img: "/assets/playgames/CasinoJokerBet.webp" },
    { id: 2, title: "Teen Patti Pro", img: "/assets/playgames/dragontiger.webp" },
    { id: 3, title: "Aviator X", img: "/assets/playgames/andar-bahar.webp" },
    { id: 4, title: "Crash Game", img: "/assets/playgames/roulette.webp" },
  ];
    const navigate = useNavigate();

  const { mac88Games } = useSelector((state) => state.casino);

  const sidebarGames = mac88Games.filter((game) => {
    const name = game.name.toLowerCase();
    return (
      name.includes("1 day") ||
          name.includes("andar baharr") ||
      name.includes("amar akbar anthonyy") ||
      name.includes("lucky 7 - a")
    );
  });
  console.log('====================================');
  console.log(sidebarGames,"ad11xxx");
  console.log('====================================');

 const handleClick = (game) => {
  const authToken = localStorage.getItem("authToken");
  const launchURL = `${CASINO_URL}/${game.eventName}/?host_id=diamond222&token=${authToken}`;

  const encodedLaunch = encodeURIComponent(launchURL);

  navigate(
    `/casino-detail?launchURL=${encodedLaunch}&pName=mac88&gameName=${game.name
      .toLowerCase()
      .replace(/\s+/g, "-")}`
  );
};

  return (
    <div className="w-full lg:hidden">
      {/* Header */}
      <div className="bg-theme3 uppercase text-center py-1 font-medium text-white">
        New Launch
      </div>

      {/* Swiper Slider */}
      <div className="">
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          pagination={false}
          spaceBetween={0}
          slidesPerView={3}
          loop={true}
          breakpoints={{
            480: { slidesPerView: 2.5 },
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
        >
          {sidebarGames?.map((item) => (
            <SwiperSlide key={item.id}>
              <div   onClick={() => handleClick(item)} className="bg-white shadow border flex flex-col items-center">
                <img
                  src={item.img_2}
                  alt={item.name}
                  className="w-full h-[150px]"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default NewLaunch;
