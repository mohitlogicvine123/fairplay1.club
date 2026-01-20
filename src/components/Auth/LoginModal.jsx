import { memo, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import * as yup from "yup";
import { Formik, Form, Field } from "formik";
import {
  loginUser,
  loginDemoUser,
} from "../../store/slices/authSlice/LoginSlice";
import { showToast } from "../../components/toast/customToast";
import { postAPI } from "../../services/apiInstance";
import { BsWhatsapp } from "react-icons/bs";
import {
  hideAuthPopup,
  showAuthPopup,
} from "../../store/slices/authPopupSlice/authPopupSlice";
import { LiaEyeSlashSolid } from "react-icons/lia";
import { LiaEyeSolid } from "react-icons/lia";
import { FaUserAlt } from "react-icons/fa";
import { IoIosLock, IoMdLock } from "react-icons/io";
import { Link } from "react-router";
const siteurl = import.meta.env.VITE_SITE_URL;

const validationSchema = yup.object({
  username: yup.string().required("Username is required"),
  password: yup
    .string()
    .required("Password is required")
    .min(4, "Password must be at least 4 characters"),
});

const LoginModal = ({ isOpen }) => {
  const dispatch = useDispatch();
  const [isAnimating, setIsAnimating] = useState(false);
  const [showPass, setShowPass] = useState("");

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
    dispatch(hideAuthPopup());
  };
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

  const handleForgotPassword = () => {
    dispatch(hideAuthPopup());
    setTimeout(() => {
      dispatch(showAuthPopup({ type: "forgotpassword" }));
    }, 500);
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const activity_details = window.ipInfo || "";

      const payload = {
        user: {
          username: values.username,
          password: values.password,
          siteurl: siteurl,
          manager: "",
          activity_details,
        },
      };

      const res = await postAPI("/loginUser", payload);

      if (res?.data?.success && res?.data?.output?.verifytoken) {
        const token = res.data.output.verifytoken;
        const user = res.data.output.details;

        dispatch(loginUser({ token, user }));
        showToast.success(res?.data?.message || "Login Successful");
        handleClose();
      } else {
        showToast.error(res?.data?.message || "Failed to Login User!");
      }
    } catch (err) {
      console.log(err);
      showToast.error(err.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoLogin = async () => {
    try {
      const res = await postAPI("/LoginWithDemo");

      if (res?.data?.success && res?.data?.user?.verifytoken) {
        const token = res.data.user.verifytoken;
        const user = res.data.user.details;

        dispatch(loginDemoUser({ token, user }));
        showToast.success(res?.data?.message || "Login Successful");
        handleClose();
      } else {
        showToast.error(res?.data?.message || "Failed to Login User!");
      }
    } catch (err) {
      console.log(err);
      showToast.error(err.message || "Something went wrong");
    }
  };

  return (
    <>
      <div
        onClick={handleClose}
        className={`fixed inset-0 bg-[#1e1e1e] my-3 h-screen overflow-y-auto flex items-center justify-center z-50 transition-all duration-500 ease-out ${isAnimating ? "" : ""}`}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`relative w-[450px] h-full rounded-[4px] justify-center bg-cover bg-center overflow-hidden flex flex-col items-center transition-all duration-500 ease-out bg-[#000000bf] border-2 border-theme1 ${
            isAnimating
              ? "translate-y-0 opacity-100 scale-100"
              : "-translate-y-full opacity-0 scale-95"
          }`}
        >
        <div className="size-full p-4">
          <div className="w-full">
            <div className="flex justify-center mb-4">
              <img src="assets/img/logo.png" className="w-[200px]" alt="Logo" />
            </div>
            <Formik
              initialValues={{ username: "", password: "" }}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, touched, errors, values }) => (
                <Form className="flex flex-col md:gap-3.5 gap-2.5">
                  <div>
                    <div className="flex items-center gap-2 pl-2">
                      <FaUserAlt className="text-white" />
                      <div className="relative w-full">
                        <Field
                          type="text"
                          name="username"
                          id="username"
                          className={`bg-transparent outline-none peer py-1 text-white border-b border-theme1 w-full`}
                        />
                        <label
                          htmlFor="username"
                         className={`absolute left-0 transition-all duration-300 peer-focus:top-1/2 peer-focus:-translate-y-1/2 peer-focus:text-sm peer-focus:text-theme1
                            ${
                                values.username
                                ? "-top-2 text-xs text-[#ffffffb3]"
                                : "top-1/2 -translate-y-1/2 text-sm text-theme1"
                            }`}
                        >
                          Username
                        </label>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 pl-2 mt-7">
                      <IoIosLock className="text-white text-[18px]" />
                      <div className="relative w-full">
                        <Field
                          type={showPass ? "text" : "password"}
                          name="password"
                          id="password"
                          className={`bg-transparent outline-none peer py-1 text-white border-b border-theme1 w-full`}
                        />
                        <label
                          htmlFor="password"
                          className={`absolute left-0 transition-all duration-300 peer-focus:top-1/2 peer-focus:-translate-y-1/2 peer-focus:text-sm peer-focus:text-theme1
                            ${
                                values.password
                                ? "-top-2 text-xs text-[#ffffffb3]"
                                : "top-1/2 -translate-y-1/2 text-sm text-theme1"
                            }`}
                        >
                          Password
                        </label>
                        <button
                          type="button"
                          className="px-2 absolute right-0 top-[50%] -translate-y-[50%]"
                          onClick={() => setShowPass((prev) => !prev)}
                        >
                          {showPass ? (
                            <LiaEyeSlashSolid className="text-theme1" />
                          ) : (
                            <LiaEyeSolid className="text-theme1" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-6">
                    <input
                      type="checkbox"
                      id="rememberme"
                      className="bg-transparent none border border-theme1 appearance-none w-4 h-5 checked:bg-theme1 rounded"
                    />
                    <label
                      htmlFor="rememberme"
                      className="text-sm text-[#ffffffb3]"
                    >
                      Remember Me
                    </label>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <button
                      onClick={handleForgotPassword}
                      className="border w-full border-theme1 bg-theme1 rounded uppercase text-white text-sm h-[44px] hover:bg-theme1 transition-all ease-in-out duration-300"
                    >
                      Forgot Password?
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="border border-theme1 w-full rounded uppercase text-white text-sm h-[44px] hover:bg-theme1 transition-all ease-in-out duration-300"
                    >
                      <span className="max-md:hidden">LOGIN</span>
                      <span className="md:hidden">Log In</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleDemoLogin}
                      className="border border-theme2 bg-theme2 w-full rounded uppercase text-white text-sm h-[44px] hover:bg-theme2 transition-all ease-in-out duration-300"
                    >
                      Demo Login
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
          <div className="mt-2 w-full">
            <div className="text-center text-white">
              Get your ready-made ID from whatsapp
            </div>
            <div className="mt-2 grid grid-cols-3 w-full">
              <div className="flex items-center gap-1">
                <img
                  src="assets/img/upgrade.png"
                  alt="diamond upgrade"
                  className="size-[45px] brightness-[10000]"
                />
                <div className="text-[11px] text-white font-thin text-capitalize">
                  Diamond <br />
                  Upgrade
                </div>
              </div>
              <div className="flex items-center gap-1">
                <img
                  src="assets/img/support.png"
                  alt="support"
                  className="size-[45px] brightness-[10000]"
                />
                <div className="text-[11px] text-white font-thin text-capitalize">
                  1 to 1 <br />
                  customer
                  <br /> support
                </div>
              </div>
              <div className="flex items-center gap-1">
                <img
                  src="assets/img/support2.png"
                  alt="diamond upgrade"
                  className="size-[45px] brightness-[10000]"
                />
                <div className="text-[11px] text-white font-thin text-capitalize">
                  Diamond <br />
                  Upgrade
                </div>
              </div>
            </div>
          </div>
          <Link
            to=""
            className="bg-theme1 flex items-center justify-center gap-2 p-[14px] rounded uppercase text-white text-[18px] mt-2 w-full text-center"
          >
            <span>
              <BsWhatsapp className="inline mr-2" />
              Join WhatsApp Channel (For Bonus)
            </span>
          </Link>
          <div className="h-[1px] w-[70%] bg-theme1 mt-2"></div>
          <div className="text-center text-white w-full text-xs mt-5">
            For whitelabel enquiry, please contact <br />
            fairplay1official@gmail.com
          </div>
        </div>
        </div>
      </div>
    </>
  );
};

export default memo(LoginModal);
