import { memo, useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as yup from "yup";
import { IoMdClose } from "react-icons/io";
import { showToast } from "../../components/toast/customToast";
import { postAPI, postAPIAuth } from "../../services/apiInstance";
import { loginUser } from "../../store/slices/authSlice/LoginSlice";
import { hideAuthPopup } from "../../store/slices/authPopupSlice/authPopupSlice";
const managerId = import.meta.env.VITE_MANAGER_ID;

// Step 1 validation - Phone number
const step1ValidationSchema = yup.object({
  countryCode: yup.string().required("Country code is required"),
  mobile: yup
    .string()
    .required("Mobile number is required")
    .matches(/^[0-9]{10}$/, "Mobile number must be 10 digits"),
});

// Step 2 validation - OTP
const step2ValidationSchema = yup.object({
  otp: yup
    .string()
    .required("OTP is required")
    .matches(/^[0-9]{4,6}$/, "OTP must be 4-6 digits"),
});

const COUNTRY_CODES = [
  { code: "91", flag: "🇮🇳", label: "India" },
  { code: "971", flag: "🇦🇪", label: "UAE" },
  { code: "880", flag: "🇧🇩", label: "Bangladesh" },
  { code: "94", flag: "🇱🇰", label: "Sri Lanka" },
];

const ForgotPasswordModal = ({ isOpen }) => {
  const dispatch = useDispatch();
  const [isAnimating, setIsAnimating] = useState(false);
  const [step, setStep] = useState(1); // 1 = phone, 2 = OTP
  const [otpData, setOtpData] = useState({
    orderId: "",
    phone: "",
    verificationId: "",
    countryCode: "91",
    otpMessage: '',
  });
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);


  useEffect(() => {
    if (isOpen) {
      requestAnimationFrame(() => {
        setIsAnimating(true);
      });
    } else {
      setIsAnimating(false);
    }
  }, [isOpen]);

  const handleClose = () => {
    setStep(1);
    setOtpData({
      orderId: "",
      phone: "",
      verificationId: "",
      countryCode: "+91",
    });
    dispatch(hideAuthPopup());
  };


  // Step 1: Send OTP
  const handleSendOtp = async (values, { setSubmitting }) => {
    try {
      const payload = {
        phone: values.mobile,
        managerId: managerId,
        countryCode: values.countryCode.replace("+", ""),
      };

      const res = await postAPIAuth("/createOtpAPI", payload);

      if (!res.data?.success) {
        showToast.error(res.data?.message || "Failed to send OTP");
        return;
      }

      const apiData = res?.data;
      setOtpData({
        orderId: apiData.orderId,
        phone: apiData?.response?.data?.mobileNumber || values.mobile,
        verificationId: apiData?.response?.data?.verificationId || "",
        countryCode: values.countryCode,
        otpMessage: apiData?.message
      });

      setStep(2);
    } catch (err) {
      console.error(err);
      showToast.error(err.message || "Could not send OTP");
    } finally {
      setSubmitting(false);
    }
  };

  // Step 2: Verify OTP and Login
  const handleVerifyOtp = async (values, { setSubmitting }) => {
    try {
      const ipInfo = window.ipInfo || "";

      const payload = {
        phone: otpData.phone,
        otp: values.otp,
        orderId: otpData.orderId,
        managerId,
        activity_details: ipInfo,
      };

      const res = await postAPI("/loginWithOtpAPI", payload);

      if (res.data?.success) {
        // Handle login response (adjust based on your API structure)
        const token = res.data?.output?.verifytoken;
        const user = res.data?.output?.details;

        if (token && user) {
          dispatch(loginUser({ token, user }));
          showToast.success("Login successful!");
          handleClose();
        } else {
          showToast.error("Login failed. Please try again.");
        }
      } else {
        showToast.error(res.data?.message || "Invalid OTP");
      }
    } catch (err) {
      console.error(err);
      showToast.error(err.message || "OTP verification failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div
        onClick={handleClose}
        className={`fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 ${
          isAnimating ? "bg-opacity-50" : "bg-opacity-0"
        }`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`md:min-w-[500px] md:max-w-[500px] max-md:w-full flex md:h-[69%] h-full justify-center items-center bg-[#0b1c1f] text-white relative transition-all duration-500 ease-out ${
            isAnimating
              ? "translate-y-0 opacity-100 scale-100"
              : "-translate-y-full opacity-0 scale-95"
          }`}
        >
          <button
            onClick={handleClose}
            className="absolute md:top-3 top-1 md:right-3 right-1 text-white "
          >
            <IoMdClose />
          </button>
          <div className="bg-[#111] rounded-[12px] max-md:w-[90%] flex flex-col justify-center border-[2px] border-white p-5 md:min-w-[430px] h-[90%]">
            <div className="w-full flex justify-center mb-8">
              <img src="/assets/img/logo.png" className="md:h-14 h-[47px]" alt="Logo" />
            </div>

            {/* Step 1: Phone Number */}
            {step === 1 && (
              <Formik
                initialValues={{ countryCode: "91", mobile: "" }}
                validationSchema={step1ValidationSchema}
                onSubmit={handleSendOtp}
              >
                {({ isSubmitting, touched, errors }) => (
                  <Form>

                      <div className="flex items-center overflow-hidden mb-1 border-b">
                        <Field
                          as="select"
                          name="countryCode"
                          className="px-2 py-3 outline-none text-white bg-[#1d1d1d] cursor-pointer"
                        >
                          {COUNTRY_CODES.map((country) => (
                            <option key={country.code} value={country.code}>
                              {country.flag} +{country.code}
                            </option>
                          ))}
                        </Field>

                        <Field
                          type="tel"
                          name="mobile"
                          placeholder="Mobile No."
                          maxLength="10"
                          onInput={(e) => {
                            e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
                          }}
                          className={`flex-1 bg-transparent p-3 placeholder:text-white text-xs outline-none text-center text-white ${
                            touched.mobile && errors.mobile ? "border-red-500" : ""
                          }`}
                        />
                      </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#c1943b] text-xs mt-6 py-3.5 rounded-md text-white disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                    >
                      {"GET OTP"}
                    </button>
                  </Form>
                )}
              </Formik>
            )}

            {/* Step 2: OTP Verification */}
            {step === 2 && (
              <Formik
                initialValues={{ otp: "" }}
                validationSchema={step2ValidationSchema}
                onSubmit={handleVerifyOtp}
              >
                {({ isSubmitting, touched, errors }) => (
                  <Form>
                    <h2 className="text-xl font-semibold mb-4 text-center">
                      Verify OTP
                    </h2>

                    <div className="w-full bg-green-200 text-black font-semibold text-center py-2 rounded mb-4">
                      {otpData?.otpMessage}
                    </div>

                    <div className="flex items-center bg-black border border-gray-600 rounded mb-3 overflow-hidden">
                      <div className="px-3 text-white">+{otpData.countryCode}</div>
                      <span className="text-gray-500 mx-2">|</span>
                      <input
                        disabled
                        value={otpData.phone}
                        className="flex-1 bg-transparent p-3 outline-none text-gray-400"
                      />
                    </div>

                    <div>
                      <Field
                        type="tel"
                        name="otp"
                        placeholder="Enter OTP"
                        maxLength="4"
                        onInput={(e) => {
                          e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 10);
                        }}
                        className={`w-full bg-black text-white p-3 rounded border mb-1 outline-none ${
                          touched.otp && errors.otp
                            ? "border-red-500"
                            : "border-gray-600"
                        }`}
                      />
                      <ErrorMessage
                        name="otp"
                        component="div"
                        className="text-red-500 text-xs mt-1 ml-1"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#c1943b] mt-4 py-3 rounded text-black font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                    >
                      {"LOGIN WITH OTP"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="w-full mt-3 text-[#c1943b] underline text-sm hover:text-[#d4a54a] transition-colors"
                    >
                      Change Number
                    </button>
                  </Form>
                )}
              </Formik>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default memo(ForgotPasswordModal);
