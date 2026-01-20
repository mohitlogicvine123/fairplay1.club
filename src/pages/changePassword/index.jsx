import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { showToast } from "../../components/toast/customToast";
import { postAPIAuth } from "../../services/apiInstance";
import { useDispatch, useSelector } from "react-redux";
import AppLoading from "../../components/ui/Loadings/AppLoading";
import { logoutUser } from "../../store/slices/authSlice/LoginSlice";

const validationSchema = Yup.object({
  currentPassword: Yup.string()
    .required("The Old Password field is required"),
  
  newPassword: Yup.string()
    .required("The New Password field is required")
    .min(6, "The New Password field must be at least 6 characters"),
  
  confirmPassword: Yup.string()
    .required("The Confirm Password field is required")
    .oneOf([Yup.ref("newPassword"), null], "The Confirm Password confirmation does not match"),
});


const ChangePassword = () => {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.user);
  const [loading, setLoading] = useState(false);



  const formik = useFormik({
    initialValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: validationSchema,
    validateOnChange: true,
    validateOnBlur: true,
    onSubmit: async (values, { resetForm }) => {
      if(!token) return;
      const activity_details = window.ipInfo || '';

      const payload = {
        token: token,
        password: values.currentPassword,
        npassword: values.newPassword,
        targetUser: "",
        activity_details,
      };

      try {
        setLoading(true);
        const res = await postAPIAuth("updatePasswordAPI", payload);

        if (res?.data?.success) {
          showToast.success("Password updated successfully!");
          resetForm();
          dispatch(logoutUser());
        } else {
          showToast.error(res?.data?.message || "Password update failed!");
        }
      } catch (error) {
        showToast.error(error?.response?.data?.message || "Something went wrong!");
      } finally {
        setLoading(false);
      }
    },
  });


  return (
    <div className="w-full flex justify-center items-start md:items-center md:py-10 max-md:p-2">
      {/* Card */}
      <div className="md:w-[90%] md:max-w-[400px] max-md:w-full overflow-hidden md:bg-[#f8f8f8] bg-[#202020] md:border border-gray-300 md:rounded-lg rounded-[7px] md:shadow-[0px_2px_3px_#202020] md:p-5">
        <h2 className="text-[15px] md:font-bold font-medium max-md:text-white max-md:px-3 max-md:py-2 max-md:bg-gradient-gold">
          Change Password
        </h2>
        
        <form 
          className="flex flex-col md:gap-6 gap-3 md:mt-9 max-md:p-4"
          onSubmit={formik.handleSubmit}
        >
          <div>
            <input
              type="password"
              name="currentPassword"
              placeholder="Old Password"
              value={formik.values.currentPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`md:bg-white bg-transparent border md:border-[#ccc] border-[#aaaaaa4d] max-md:text-white max-md:focus:bg-white max-md:focus:text-[#495057] rounded text-xs px-2 md:py-2 py-3 w-full outline-none ${
                (formik.touched.currentPassword && formik.errors.currentPassword)?
                'max-md:border-[#dc3545]' : 'max-md:border-[#aaaaaa]/30 max-md:focus:border-[#fffefe]'
              }`}
            />
            {formik.touched.currentPassword && formik.errors.currentPassword && (
              <div className="w-full mt-1 text-xs text-[#dc3545]">
                <div className="min-h-8">{formik.errors.currentPassword}</div>
              </div>
            )}
          </div>
          <div>
            <input
              type="password"
              name="newPassword"
              placeholder="New Password"
              value={formik.values.newPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`md:bg-white bg-transparent border md:border-[#ccc] border-[#aaaaaa4d] max-md:text-white max-md:focus:bg-white max-md:focus:text-[#495057] rounded text-xs px-2 md:py-2 py-3 w-full outline-none ${
                (formik.touched.newPassword && formik.errors.newPassword)?
                'max-md:border-[#dc3545]' : 'max-md:border-[#aaaaaa]/30 max-md:focus:border-[#fffefe]'
              }`}
            />
            {formik.touched.newPassword && formik.errors.newPassword && (
              <div className="w-full mt-1 text-xs text-[#dc3545]">
                <div className="min-h-8">{formik.errors.newPassword}</div>
              </div>
            )}
          </div>
          <div>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Repeat Password"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={`md:bg-white bg-transparent border md:border-[#ccc] border-[#aaaaaa4d] max-md:text-white max-md:focus:bg-white max-md:focus:text-[#495057] rounded text-xs px-2 md:py-2 py-3 w-full outline-none ${
                (formik.touched.confirmPassword && formik.errors.confirmPassword)?
                'max-md:border-[#dc3545]' : 'max-md:border-[#aaaaaa]/30 max-md:focus:border-[#fffefe]'
              }`}
            />
            {formik.touched.confirmPassword && formik.errors.confirmPassword && (
              <div className="w-full mt-1 text-xs text-[#dc3545]">
                <div className="min-h-8">{formik.errors.confirmPassword}</div>
              </div>
            )}
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading || !formik.isValid}
              className="w-full max-md:uppercase md:w-40 md:bg-[#15803d] max-md:bg-gradient-gold hover:bg-[#166534] text-white md:text-xs md:py-2 py-3 rounded-[4px] transition-colors duration-200"
            >
              Save
            </button>
          </div>
        </form>
      </div>
      {loading&& <AppLoading />}
    </div>
  );
};

export default ChangePassword;
