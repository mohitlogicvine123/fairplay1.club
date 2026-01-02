import { memo, useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import * as yup from "yup";
import { Formik, Form, Field } from "formik";
import { loginUser, loginDemoUser } from "../../store/slices/authSlice/LoginSlice";
import { showToast } from "../../components/toast/customToast";
import { postAPI } from "../../services/apiInstance";
import { DiAndroid } from "react-icons/di";
import { hideAuthPopup, showAuthPopup } from "../../store/slices/authPopupSlice/authPopupSlice";
import { LiaEyeSlashSolid } from "react-icons/lia";
import { LiaEyeSolid } from "react-icons/lia";
const siteurl = import.meta.env.VITE_SITE_URL;


const validationSchema = yup.object({
    username: yup.string().required("Username is required"),
    password: yup.string().required("Password is required").min(4, "Password must be at least 4 characters"),
});


const LoginModal = ({ isOpen }) => {
    const dispatch = useDispatch();
    const [isAnimating, setIsAnimating] = useState(false);
    const [showPass, setShowPass]=useState("")
    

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

    const handleForgotPassword = () => {
        dispatch(hideAuthPopup());
        setTimeout(() => {
            dispatch(showAuthPopup({ type: 'forgotpassword' }));
        }, 500);
    };


    const handleSubmit = async (values, { setSubmitting }) => {
        try {
            const activity_details = window.ipInfo || '';          

            const payload = {
                user: {
                    username: values.username,
                    password: values.password,
                    siteurl: siteurl,
                    manager: "",
                    activity_details
                }
            };

            const res = await postAPI("/loginUser", payload);

            if(res?.data?.success && res?.data?.output?.verifytoken) {
                const token = res.data.output.verifytoken;
                const user = res.data.output.details;

                dispatch(loginUser({ token, user }));                
                showToast.success(res?.data?.message || "Login Successful");
                handleClose();
            } else {
                showToast.error(res?.data?.message || 'Failed to Login User!');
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

            if(res?.data?.success && res?.data?.user?.verifytoken) {
                const token = res.data.user.verifytoken;
                const user = res.data.user.details;

                dispatch(loginDemoUser({ token, user }));                
                showToast.success(res?.data?.message || "Login Successful");
                handleClose();
            } else {
                showToast.error(res?.data?.message || 'Failed to Login User!');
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
                className={`fixed inset-0 bg-black flex items-center justify-center z-50 transition-all duration-500 ease-out ${isAnimating ? "bg-opacity-50" : "bg-opacity-0"}`}
            >

                <div
                    onClick={(e) => e.stopPropagation()}
                    className={`relative w-[500px] md:h-[95vh] h-screen rounded-[4px] justify-center bg-cover bg-center shadow-2xl overflow-hidden flex flex-col items-center transition-all duration-500 ease-out ${
                        isAnimating ? "translate-y-0 opacity-100 scale-100"  : "-translate-y-full opacity-0 scale-95"
                    }`}
                    style={{
                        backgroundImage: "url('assets/img/loginback.jpg')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                    }}
                >
                    <button
                        onClick={handleClose}
                        className="absolute right-3 top-3 text-2xl font-bold w-8 h-8 rounded-full flex items-center justify-center max-md:text-white hover:bg-white hover:bg-opacity-20 transition-colors"
                    >
                        ×
                    </button>
                    
                    <div className="md:w-[320px] w-[80%]">
                        <div className="md:p-6 p-4 bg-opacity-10">

                            <div className="flex justify-center mb-4">
                                <img src="assets/img/logo.png" className="h-12" alt="Logo" />
                            </div>

                            <Formik
                                initialValues={{ username: "", password: "" }}
                                validationSchema={validationSchema}
                                onSubmit={handleSubmit}
                            >
                                {({ isSubmitting, touched, errors }) => (
                                    <Form className="flex flex-col md:gap-3 gap-2.5">

                                        <div>
                                            <div className="flex items-center bg-white rounded md:mb-1 mb-2.5">
                                                <Field
                                                    type="text"
                                                    name="username"
                                                    placeholder="Username"
                                                    className={`w-full p-2 outline-none md:h-[36px] h-[41px] md:text-xs rounded-[2px]`}
                                                />
                                            </div>
                                            <div className="flex items-center bg-white rounded">
                                                <Field
                                                    type={showPass?"text":"password"}
                                                    name="password"
                                                    placeholder="Password"
                                                    className={`w-full p-2 outline-none md:h-[36px] h-[41px] md:text-xs rounded-[2px]`}
                                                />
                                                <button type="button" className="px-2" onClick={()=>setShowPass(prev=>!prev)}>
                                                    {showPass?<LiaEyeSlashSolid />:<LiaEyeSolid />}
                                                </button>
                                            </div>
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full md:bg-[#b88831] max-md:bg-gradient-gold max-md:rounded-[4px] md:text-white max-md:font-bold text-[16px] h-[40px] md:mt-3 "
                                        >
                                            <span className="max-md:hidden">LOGIN</span>
                                            <span className="md:hidden">Log In</span>
                                        </button>

                                        <div className="">

                                        <button
                                            type="button"
                                            onClick={handleDemoLogin}
                                            className="w-full md:bg-[#b88831] md:uppercase max-md:bg-gradient-gold max-md:rounded-[4px] md:text-white max-md:font-bold text-[16px] h-[40px]"
                                        >
                                            Login With Demo ID
                                        </button>
                                            <button type="button" className="w-full md:mt-1 mt-2.5 bg-gradient-gold text-[12px] text-black py-2.5 rounded items-center flex justify-center gap-1 md:h-[32px] h-[48px] border border-[#007bff]"
                                        >
                                            Download APK <DiAndroid className="md:text-lg text-xl max-md:text-white" />
                                        </button>
                                        </div>
                                    </Form>

                                )}
                            </Formik>
                            
                            <div className="w-full bg-[#b88831] text-black py-2 rounded mt-4 flex justify-center items-center gap-1 h-[38px]">
                                <button onClick={handleForgotPassword} className="underline max-md:text-[15px]">
                                    Forgot Password?
                                </button>
                            </div>

                            <p className="text-center text-white md:text-xs font-bold mt-3">
                                WINOFFICIAL@GMAIL.COM
                            </p>
                        </div>
                    </div>
                    <div className="flex md:hidden px-4 justify-around w-full items-center absolute bottom-6">
                        <img src="assets/img/game-care.svg" alt="" />
                        <img src="assets/img/restricted-regions-logo.svg" alt="" />
                        <img src="assets/img/underage-logo.svg" alt="" />
                    </div>
                </div>
            </div>
        </>
    );
}


export default memo(LoginModal)