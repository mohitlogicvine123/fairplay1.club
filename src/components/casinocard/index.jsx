import { memo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { CASINO_URL } from "../../services/axiosInstance";
import { postAPIAuth } from "../../services/apiInstance";

const CasinoCard = ({ title, image, eventName, provider, gameId }) => {
  const navigate = useNavigate();
  const authToken = localStorage.getItem("authToken");

  const gameNameSlug = title.toLowerCase().replace(/\s+/g, "-");
  const pNameSlug = provider.toLowerCase().replace(/\s+/g, "");

  const mac88LaunchURL = `${CASINO_URL}/${eventName}/?host_id=diamond222&token=${authToken}`;

  const handleClick = useCallback(async () => {
    let finalLaunchURL = "";

    if (provider === "MAC88") {
      finalLaunchURL = encodeURIComponent(mac88LaunchURL);
    } else {
      try {
        const res = await postAPIAuth("/singleGameAPI", { gameId: gameId });
        if (!res?.data?.data?.url) {
          console.error("Launch URL missing for provider:", provider);
          return;
        }

        finalLaunchURL = encodeURIComponent(res?.data?.data?.url)
        console.log(finalLaunchURL,"sd121final");
        
      } catch (err) {
        console.error("Failed to get game launch URL:", err);
        return;
      }
    }


    navigate(
      `/casino-detail?launchURL=${finalLaunchURL}&pName=${pNameSlug}&gameName=${gameNameSlug}`
    );
  }, [provider, gameId, mac88LaunchURL, navigate, pNameSlug, gameNameSlug]);

  return (
    <div onClick={handleClick} className="cursor-pointer bg-white overflow-hidden">
      <div className="relative w-full overflow-hidden">
        <img
          loading="eager"
          src={image}
          alt={title}
          className="w-full h-[100px] md:h-[135px] object-cover"
        />
      </div>

      <div className="w-full lg:bg-[#c2912e] max-md:uppercase bg-[#535353] max-lg:w-[90%] max-lg:[clip-path:polygon(0px_0px,100%_0%,85%_100%,0%_100%)] lg:hover:bg-[#b17f1c] text-white md:font-semibold font-medium md:text-[13px] text-xs px-1.5 py-1">
        Play Now
      </div>
    </div>
  );
};

export default memo(CasinoCard);
