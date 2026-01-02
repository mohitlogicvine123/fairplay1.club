import { useState, useEffect } from "react";
import { IoMdClose } from "react-icons/io";
import { postAPIAuth } from "../../services/apiInstance";
const managerId = import.meta.env.VITE_MANAGER_ID;

export default function ForgotPasswordModal({ onForgotClose, onSubmit }) {
  const [animate, setAnimate] = useState(false);
  const [countryCode, setCountryCode] = useState("+91");
  const [mobile, setMobile] = useState("");
  useEffect(() => {
    setTimeout(() => setAnimate(true), 10);
  }, []);


const createOtpAPI = async () => {
  const fullPhone = `${mobile}`;

  const payload = {
    phone: fullPhone,
    managerId: managerId,
    countryCode: countryCode.replace("+", "") 
  };


  return await postAPIAuth("/createOtpAPI", payload, {
    skipEncryption: true
  });
};

const handleSubmit = async () => {
  if (!mobile || mobile.length < 10) {
    alert("Enter valid mobile number!");
    return;
  }

  try {
    const res = await createOtpAPI();
    const apiData = res?.data
   localStorage.setItem("otpOrderId", apiData.orderId);
  localStorage.setItem("otpPhone", apiData.response?.data?.mobileNumber);
  localStorage.setItem("otpVerificationId", apiData.response?.data?.verificationId);

    if (!res.data?.success) {
      toast.error(res.data?.message || "Failed to send OTP");
      return;
    }

    
    onSubmit({
      phone: apiData.response?.data?.mobileNumber,
      orderId: apiData.orderId || ""
    });

  } catch (err) {
    console.log(err);
    toast.error("Could not send OTP");
  }
};





  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50"
     
    >
      <div className="w-[90%] flex flex-col h-[69%] justify-center max-w-md bg-[#111] text-white rounded-xl p-6 relative border border-gray-500">

        {/* Close Button */}
        <button
          className="absolute top-3 right-3 text-white text-2xl"
          onClick={() => {
            setAnimate(false);
            setTimeout(onForgotClose, 300);
          }}
        >
          <IoMdClose />
        </button>

        {/* Logo */}
        <div className="w-full flex justify-center mb-5">
          <img src="/assets/img/logo.png" className="h-14" alt="Logo" />
        </div>

        {/* Phone Input */}
        <div className="flex items-center bg-black border border-gray-600 rounded overflow-hidden">

          {/* Country Code */}
          <select
            className="bg-black px-3 py-2 outline-none text-white"
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
          >
            <option value="+91">🇮🇳 +91</option>
            <option value="+971">🇦🇪 +971</option>
            <option value="+880">🇧🇩 +880</option>
            <option value="+94">🇱🇰 +94</option>
          </select>

          {/* Divider */}
          <span className="text-gray-500 mx-2">|</span>

          {/* Mobile Input */}
          <input
            type="number"
            placeholder="Mobile no"
            className="flex-1 bg-transparent p-3 outline-none text-white"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
        </div>

        {/* Button */}
        <button
          className="w-full bg-[#c1943b] mt-6 py-3 rounded-md text-black font-semibold"
          onClick={handleSubmit}
        >
          GET OTP
        </button>

      </div>
    </div>
  );
}
