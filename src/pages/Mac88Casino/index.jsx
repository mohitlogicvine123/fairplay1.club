import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaHome } from "react-icons/fa";
import { useSelector } from "react-redux";
import axios from "axios";
import { postAPIAuth } from '../../services/apiInstance'
import AppLoading from "../../components/ui/Loadings/AppLoading";

 
const Mac88Casino = () => {
    const navigate = useNavigate();
    const { provider: providerName, gameId } = useParams();
    const user = useSelector(state => state.userDetails)
    const authToken = useSelector(state => !!state.user.token);
    const [error, setError] = useState(null);
    const [iframeSrc, setIframeSrc] = useState("");
    const [loading, setLoading] = useState('');
   



    useEffect(() => {
        const fetchMacCasino = async() => {
          const body = { providerName, gameId};
          
          setLoading(true);
          postAPIAuth('https://urapi.getid.vip/api/loginToGapApi', body).then(res => {
            console.log('res?.data: ', res?.data);
            if(res?.data?.success && res?.data?.data?.url) {
              setError(null);
              setIframeSrc(res?.data?.data?.url);
            } else {
              setError(res?.data?.message || 'Game Not Available')
              setIframeSrc('');
            }
          }).catch(err => {
            console.log('err: ', err);
            setError(err?.message || err?.data?.message || 'Game Not Available')
            setIframeSrc('');
          }).finally(() => {
            setLoading(false);
          });
        }

        fetchMacCasino();
    }, [providerName, gameId, authToken]);
 
  return (
    <>
      <div className="bg-gradient-gold flex items-center justify-between sticky top-0 z-10">
        <div className="text-white pl-2 py-3 flex items-center gap-[6px] cursor-pointer"
             onClick={() => navigate(-1)}>
          <FaHome className="text-[18px]" />
          <img src="/assets/img/logo.png" alt="logo" className="h-[22px]" />
        </div>
        <div className="flex items-center gap-[6px] pr-2">
          <img src="/assets/img/animoji.svg" alt="user" className="size-[25px]" />
          <div className="text-white text-[13px] font-semibold">{user?.userDetails?.username}</div>
        </div>
      </div>


      {loading? 
        <div className="relative">
          <AppLoading />
        </div>
        : 
        error? (
          <div className="flex flex-col items-center justify-center h-[calc(100vh-60px)] bg-black text-white">
            <h2 className="text-2xl font-bold mb-2">{error}</h2>
            <button
              onClick={() => navigate(-1)}
              className="mt-4 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold"
            >
              Go Back
            </button>
          </div>
        )
        :
        iframeSrc? 
        <iframe
          src={iframeSrc}
          title="casino-game"
          className="w-full h-[calc(100vh-60px)] border-none"
          allowFullScreen
        />
        : null
      }
      {/* {iframeSrc ? (
        <iframe
          src={iframeSrc}
          title="casino-game"
          className="w-full h-[calc(100vh-60px)] border-none"
          allowFullScreen
        />
      ) : (
        <div className="flex flex-col items-center justify-center h-[calc(100vh-60px)] bg-black text-white">
          <h2 className="text-2xl font-bold mb-2">Game Not Available</h2>
          <button
            onClick={() => navigate(-1)}
            className="mt-4 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold"
          >
            Go Back
          </button>
        </div>
      )} */}
    </>
  );
};
 
export default Mac88Casino;