import { useState, useEffect } from "react";
import { IoMdClose } from "react-icons/io";
import { showToast } from "../../components/toast/customToast";
import { verifyOtpApi } from "../../services/userApi";
import { postAPI } from "../../services/axiosInstance";
const managerId = import.meta.env.VITE_MANAGER_ID;

export default function ForgotPasswordStep2({
  onClose,
  phone,
  countryCode = "+91",
  onSubmit
}) {
  const [animate, setAnimate] = useState(false);
  const [otp, setOtp] = useState("");
  const orderId = localStorage.getItem("otpOrderId");
  const storedPhone = localStorage.getItem("otpPhone");

  useEffect(() => {
    setTimeout(() => setAnimate(true), 10);
  }, []);

const verifyOtpApi = async () => {
  const ipInfo = window.ipInfo;

  const payload = {
    phone: storedPhone,
    otp,
    orderId,
    managerId,
    activity_details: ipInfo || ""
  };


  return await postAPI("/loginWithOtpAPI", payload);
};
const handleVerifyOtp = async () => {
  if (!otp) return showToast.error("Enter OTP");



  try {
    const res = await verifyOtpApi();

    if (res.data.success) {
      showToast.success("OTP Verified!");
      onSubmit(res.data);
      onClose();
    } else {
      showToast.error(res.data.message || "Invalid OTP");
    }
  } catch (err) {
    console.log(err);
    showToast.error("OTP verification failed");
  }
};


  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50"
      style={{
        transform: animate ? "translateY(0)" : "translateY(-40px)",
        transition: "transform 0.3s ease-in-out",
      }}
    >
      <div className="w-[90%] max-w-md bg-[#111] text-white rounded-xl p-6 relative border border-gray-500">

   
        <button
          className="absolute top-3 right-3 text-white text-2xl"
          onClick={() => {
            setAnimate(false);
            setTimeout(onClose, 300);
          }}
        >
          <IoMdClose />
        </button>

 
        <div className="w-full flex justify-center mb-4">
          <img src="/assets/img/logo.png" className="h-16" alt="Logo" />
        </div>

        <div className="w-full bg-green-200 text-black font-semibold text-center py-2 rounded mb-4">
          OTP Sent Successfully!
        </div>

    
        <div className="flex items-center bg-black border border-gray-600 rounded mb-3 overflow-hidden">
          <div className="px-3 text-white flex items-center gap-2">
            🇮🇳 {countryCode}
          </div>
          <span className="text-gray-500 mx-2">|</span>

          <input
            disabled
            value={storedPhone}
            className="flex-1 bg-transparent p-3 outline-none text-white"
          />
        </div>


        <input
          type="text"
          placeholder="Enter OTP"
          className="w-full bg-black text-white p-3 rounded border border-gray-600 mb-3"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

   
        <button
          className="w-full bg-[#c1943b] py-3 rounded text-black font-semibold"
          onClick={handleVerifyOtp}
        >
          Login With OTP
        </button>

      </div>
    </div>
  );
}
