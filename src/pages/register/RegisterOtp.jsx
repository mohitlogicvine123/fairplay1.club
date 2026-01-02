import { useState, useEffect } from "react";
import { IoMdClose } from "react-icons/io";
import { verifyOtpApi } from "../../services/userApi";
import { showToast } from "../../components/toast/customToast";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
const siteurl = import.meta.env.VITE_SITE_URL;
const managerId = import.meta.env.VITE_MANAGER_ID;

export default function RegisterOtp({ phone, orderId, password, referral, goBack }) {
  const [otp, setOtp] = useState("");
   const [mobile, setMobile] = useState("");
const [showOtpScreen, setShowOtpScreen] = useState(false);

  const storedPhone = localStorage.getItem("otpPhone");
  const [countryCode, setCountryCode] = useState("+91");
  const [formErrors, setFormErrors] = useState({});
  const dispatch = useDispatch();
  const { token, data } = useSelector((state) => state.user);
  const navigate = useNavigate()

  const [timer, setTimer] = useState(60);

  // countdown timer
  useEffect(() => {
    if (timer > 0) {
      const t = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [timer]);

 const handleVerify = async () => {
    if (mobile.length < 10) return showToast.error("Enter valid mobile number");
    if (password.length < 6) return showToast.error("Password must be at least 6 characters");

    const payload = {
      details: {
        _id: managerId,
        username: siteurl,
        role: "admin",
      },
      newUser: {
        username: mobile,
        fullname: "",
        password: password,
        referrBy: referral,
      },
      otp: "",
      orderId: "",
      countryCode: "91",
      type: "",
    };

    console.log("REGISTER OTP PAYLOAD:", payload);

    try {
     const res = await postAPI("/createUserOtpAPI", payload);
      console.log("OTP RESPONSE:", res.data);

      if (!res.data.success) {
        showToast.error(res.data.message || "Failed to send OTP");
        return;
      }

      
      setShowOtpScreen(true);

    } catch (err) {
      console.log(err);
      showToast.error("Something went wrong");
    }
  };

  return (
     <div className="min-h-screen w-full flex items-center justify-center bg-[#bb8726] p-4">

    <div className="w-[500px] bg-[#000] text-white rounded-xl border-[3px] border-[#d4a64c] shadow-2xl px-8 py-10">

      {/* Logo */}
      <div className="flex justify-center mb-8">
        <img src="assets/img/logo.png" className="h-[70px]" alt="Logo" />
      </div>

      {/* COUNTRY + MOBILE FIELD */}
         <div className="flex items-center gap-3 mb-6">
          <div className="bg-[#1a1a1a] border border-[#444] rounded-md px-3 py-3 text-[16px]">
         {countryCode}
          </div>
          <input
            type="tel"
            className="flex-1 bg-transparent border-b border-[#666] text-white text-[16px] py-2 outline-none"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
        </div>

      {/* PASSWORD */}
   <div className="mb-1">
          <input
            type="password"
            className="w-full bg-transparent border-b border-[#666] text-white text-[16px] py-3 outline-none"
            placeholder="Choose your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

      <p className="text-[11px] text-red-500 mb-6 mt-1">
        (Must be contained alphanumeric and more than 6 letters)
      </p>

      {/* REFERRAL */}
      <div className="text-center text-[14px] mb-1 text-[#d4d4d4]">
        Referral Code (Optional)
      </div>

      <hr className="border-[#555] mb-4" />

      <p className="text-[11px] text-[#bbb] leading-4 mb-6 text-center">
        By continuing you will receive a one-time verification code to your phone number by SMS.
      </p>

    <div className="mb-1">
          <input
            type="otp"
            className="w-full bg-transparent border-b border-[#666] text-white text-[16px] py-3 outline-none"
            placeholder="Choose your password"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
        </div>
           <button onClick={handleVerify} className="w-full bg-white text-black text-[18px] font-semibold py-4 rounded-md mb-6 transition">
      Resend Otp
      </button>
      <button onClick={handleVerify} className="w-full bg-[#d4a64c] hover:bg-[#be8d32] text-black text-[18px] font-semibold py-4 rounded-md mb-6 transition">
      Signup
      </button>

      <div className="text-center text-gray-300 text-sm mb-3">OR</div>

      {/* WHATSAPP BTN */}
      <div className="flex flex-col items-center mb-6">
        <span className="text-gray-200 text-[14px] mb-2">
          Get Your Ready-Made ID From Whatsapp
        </span>

        <button className="w-[85%] bg-[#eac269] hover:bg-[#dcb055] text-black font-semibold py-4 rounded-md flex justify-center items-center gap-3 text-[17px] transition">
          <svg width="26" height="26" fill="black" viewBox="0 0 32 32">
            <path d="M16 31C23.7..."></path>
          </svg>
          WHATSAPP NOW
        </button>
      </div>

      {/* ALREADY HAVE ACCOUNT */}
      <div className="text-center text-[15px] text-gray-200 mb-8">
        Already have account?
        <span className="text-[#d4a64c] font-semibold ml-1 cursor-pointer hover:underline">
          LOG IN
        </span>
      </div>

      {/* BONUS BOXES */}
      <div className="flex justify-between gap-3">
        <div className="bg-[#eac269] rounded-md text-black px-4 py-2 text-center font-bold w-full shadow">
          <div className="text-[15px]">300% BONUS</div>
          <div className="text-[10px]">1ST DEPOSIT</div>
        </div>

        <div className="bg-[#eac269] rounded-md text-black px-4 py-2 text-center font-bold w-full shadow">
          <div className="text-[15px]">50% BONUS</div>
          <div className="text-[10px]">2ND DEPOSIT</div>
        </div>

        <div className="bg-[#eac269] rounded-md text-black px-4 py-2 text-center font-bold w-full shadow">
          <div className="text-[15px]">10% BONUS</div>
          <div className="text-[10px]">EVERY DEPOSIT</div>
        </div>
      </div>

    </div>
  </div>
  );
}
