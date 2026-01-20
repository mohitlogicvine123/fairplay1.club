import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import * as yup from "yup";
import { showToast } from "../../components/toast/customToast";
import { Link, useNavigate } from "react-router";;
import { postAPI } from "../../services/axiosInstance";
import { loginUser } from "../../store/slices/authSlice/LoginSlice";
import { FaWhatsapp } from "react-icons/fa";
const siteurl = import.meta.env.VITE_SITE_URL;
const managerId = import.meta.env.VITE_MANAGER_ID;


const Register = () => {
  const [mobile, setMobile] = useState("");
const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
const [referral, setReferral] = useState("");
const [showOtpScreen, setShowOtpScreen] = useState(false);

  const [countryCode, setCountryCode] = useState("+91");
const dispatch = useDispatch()
  const navigate = useNavigate()
const [verifyCode, setVerifyCode] = useState(localStorage.getItem("otpOrderId"));

 const createOtpAPI = async () => {
   const fullPhone = `${mobile}`;
 
   const payload = {
     phone: fullPhone,
     managerId: managerId,
     countryCode: countryCode.replace("+", "") 
   };
 
   console.log("Create OTP Payload =>", payload);
 
   return await postAPI("/createOtpAPI", payload);
 };
 
 const handleGetOtp = async () => {
   if (!mobile || mobile.length < 10) {
     alert("Enter valid mobile number!");
     return;
   }
 
   try {
     const res = await createOtpAPI();
     const apiData = res?.data
    localStorage.setItem("otpOrderId", apiData.orderId);
        setVerifyCode(apiData.orderId);
   localStorage.setItem("otpPhone", apiData.response?.data?.mobileNumber);
   localStorage.setItem("otpVerificationId", apiData.response?.data?.verificationId);
 
     if (!res.data?.success) {
       showToast.error(res.data?.message || "Failed to send OTP");
       return;
     }
     
     if(res.data?.success){
      showToast.success("otp send succesfully")
     }
 
 
   } catch (err) {
     console.log(err);
     showToast.error("Could not send OTP");
   }
 };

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
      otp: otp,
      orderId: verifyCode,
      countryCode: "91",
      type: "",
    };


    try {
     const res = await postAPI("/createUserOtpAPI", payload);

      if (!res.data.success) {
        toast.error(res.data.message || "Failed to send OTP");
        return;
      }
  if (res?.data?.output?.verifytoken) {

      const token = res.data.output.verifytoken;
      const user = res.data.output.details;

      dispatch(loginUser({ token, user }));

      toast.success("Login Successful");}
      navigate('/dashboard')

    } catch (err) {
      console.log(err);
      toast.error("Something went wrong");
    }
  };


return (
  <>
  <div className="min-h-screen w-full flex items-center justify-center bg-[#bb8726] md:p-4 p-5">

    <div className="w-[430px] bg-[#111] text-white rounded-xl border-[2px] border-white">

      <div className="flex justify-center md:mb-12 mb-8 md:pt-3">
        <img src="assets/img/logo.png" className="w-[180px]" alt="Logo" />
      </div>
      <div className="md:px-10 px-4">
        <div className="flex items-center gap-3 md:mb-6 mb-4 relative">
            <div className="bg-[#1a1a1a] px-3 py-[7px] h-[42px] text-[16px] absolute -top-[1px]">
            {countryCode}
          </div>
          <input
            type="tel"
            placeholder="Mobile No."
            className="flex-1 bg-transparent border-b h-[43px] border-white focus:bg-black focus:border-theme0 text-center placeholder:text-white placeholder-white text-white text-[13px] py-2 outline-none"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
        </div>
        <div className="mb-1">
          <input
            type="password"
            className="flex-1 w-full bg-transparent border-b h-[43px] border-white focus:bg-black focus:border-theme0 text-center placeholder:text-white placeholder-white text-white text-[13px] py-2 outline-none"
            placeholder="Choose your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <p className="text-[8px] text-red-700 md:mb-6 mb-4 mt-1">
          (Must be contained alphanumeric and more than 6 letters)
        </p>
        <div>
          <input
              type="password"
              className="flex-1 w-full bg-transparent border-b h-[43px] border-white focus:bg-black focus:border-theme0 text-center placeholder:text-white placeholder-white text-white text-[13px] py-2 outline-none"
              placeholder="Referral Code (Optional)"
            />
        </div>
        <p className="text-[8px] leading-4 md:mb-6 mb-4 md:mt-5 mt-3">
          By continuing you will receive a one-time verification code to your phone number by SMS.
        </p>
        {verifyCode &&(
          <>
            <div className="mb-1">
              <input
                type="otp"
                className="w-full bg-transparent border-b border-[#666] placeholder:text-white text-center text-white text-[16px] py-3 outline-none"
                placeholder="OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </div>
            <button onClick={handleGetOtp} className="w-full mt-4 uppercase bg-white text-black text-[12px] py-2 rounded-md mb-5 transition">
              Resend Otp
            </button>
          </>
        )}
        <button onClick={verifyCode ?  handleVerify: handleGetOtp} className="w-full bg-theme3 hover:bg-[#be8d32] md:text-[14px] text-[13px] text-white max-md:font-semibold py-4 rounded-[4px] transition">
        {verifyCode? "signup " :"  GET OTP"}
        </button> 
        <div className="text-center text-gray-300 text-sm mb-3">OR</div>

        <div className="flex flex-col items-center md:mb-6 mb-4">
          <span className="text-gray-200 text-[16px] mb-2">
            Get Your Ready-Made ID From Whatsapp
          </span>

          <button className="w-[85%] bg-[#eac269] hover:bg-[#dcb055] text-black py-4 rounded-md flex justify-center items-center gap-2 md:text-[20px]text-[18px] transition">
            <FaWhatsapp className="md:text-[32px] text-[26px]" />
            WHATSAPP NOW
          </button>
        </div>
        <div className="text-center text-[15px] text-gray-200 md:mb-8 mb-6">
          Already have account?
          <span className="text-[#d4a64c] font-semibold ml-1 cursor-pointer hover:underline">
            LOG IN
          </span>
        </div>
      </div>
      <div className="flex justify-between md:gap-2.5 gap-2 px-1 -mb-[3px]">
        <div className="bg-gradient-gold rounded-md text-black md:px-4 px-2 text-nowrap py-2 text-center font-bold w-full">
          <div className="md:text-[15px] text-sm leading-none">300% BONUS</div>
          <div className="text-[8px] italic bg-[#0f2326] px-2 tracking-[1px] py-1 inline-block border rounded text-white border-white">1ST DEPOSIT</div>
        </div>

        <div className="bg-gradient-gold rounded-md text-black md:px-4 px-2 text-nowrap py-2 text-center font-bold w-full">
          <div className="md:text-[15px] text-sm leading-none">50% BONUS</div>
          <div className="text-[8px] italic bg-[#0f2326] px-2 tracking-[1px] py-1 inline-block border rounded text-white border-white">2ND DEPOSIT</div>
        </div>

        <div className="bg-gradient-gold rounded-md text-black md:px-4 px-2 text-nowrap py-2 text-center font-bold w-full">
          <div className="md:text-[15px] text-sm leading-none">10% BONUS</div>
          <div className="text-[8px] italic bg-[#0f2326] px-2 tracking-[1px] py-1 inline-block border rounded text-white border-white">EVERY DEPOSIT</div>
        </div>
      </div>

    </div>
  </div>
  
  </>
);


};

export default Register;
