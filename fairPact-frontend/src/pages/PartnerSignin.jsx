import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/PartnerSignin.css";
import logo from "../assets/logo.png";
import * as Yup from "yup";
import { useFormik } from "formik";
import axios from "axios";

const PartnerSignin = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const deliverySigninSchema = Yup.object({
    email: Yup.string()
      .email("Enter a valid email")
      .required("Email is required"),

    password: Yup.string().required("Password is required"),
  });

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: deliverySigninSchema,
    onSubmit: async (values) => {
      const payload = {
        email: values.email,
        password: values.password,
      };

      try {
        await axios.post("http://localhost:5000/partners/login", payload);
        console.log("login successful");
        navigate("/partner/dashboard");
      } catch (error) {
        console.log(error);
        alert(error.response?.data?.error || "Something went wrong");

        if (error.response?.status === 403) {
          navigate("/partner/signup/verify-otp", {
            state: { email: values.email },
          });
        }
      }
    },
  });

  return (
    <div className="delSigninPage">
      <div className="delSigninBox">
        <div className="delSigninLeft">
          <div className="delSigninLogo">
            <img src={logo} alt="logo" />
          </div>

          <div className="delSigninLeftTop">
            <h2>Deliver with FairPact.</h2>
            <p>
              Manage delivery requests, update shipment progress and build trust
              with buyers and sellers.
            </p>
          </div>

          <div className="delSigninLeftMiddle">
            <div className="delSigninFeat">
              <div className="delSigninIcon">
                <span
                  className="material-symbols-outlined"
                  style={{ color: "#0f6e56", fontSize: "24px" }}
                >
                  check_circle
                </span>
              </div>
              <div className="delSigninFeatText">
                <h5>Manage Deliveries</h5>
                <p>View and update your assigned deliveries.</p>
              </div>
            </div>

            <div className="delSigninFeat">
              <div className="delSigninIcon">
                <span
                  className="material-symbols-outlined"
                  style={{ color: "#0f6e56", fontSize: "24px" }}
                >
                  trending_up
                </span>
              </div>
              <div className="delSigninFeatText">
                <h5>Verified Escrows</h5>
                <p>Handle deliveries linked to secured transactions.</p>
              </div>
            </div>

            <div className="delSigninFeat">
              <div className="delSigninIcon">
                <span
                  className="material-symbols-outlined"
                  style={{ color: "#0f6e56", fontSize: "24px" }}
                >
                  balance
                </span>
              </div>
              <div className="delSigninFeatText">
                <h5>Grow Your Business</h5>
                <p>Build a reliable delivery record.</p>
              </div>
            </div>
          </div>

          <div className="delSigninLeftBottom">
            <h5>FAIRPACT &bull; SECURE TRANSACTIONS, FAIR OUTCOMES</h5>
          </div>
        </div>

        <div className="delSigninRight">
          <div className="delSigninCard">
            <div className="delSigninMobileLogo">
              <img src={logo} alt="logo" />
            </div>

            <div className="delSigninWelcome">
              <h4>Logistics partner sign in</h4>
              <p>Access your logistics dashboard.</p>
            </div>

            <form onSubmit={formik.handleSubmit}>
              <div className="delSigninInputField">
                <label htmlFor="delEmail">Email or phone number</label>
                <input
                  name="email"
                  type="text"
                  id="delEmail"
                  placeholder="Enter your email or phone number"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />

                {formik.touched.email && formik.errors.email && (
                  <p>{formik.errors.email}</p>
                )}
              </div>

              <div className="delSigninInputField">
                <label htmlFor="delPassword">Password</label>
                <div className="delSigninPasswordWrapper">
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    id="delPassword"
                    placeholder="Enter your password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  <span
                    className="delSigninEyeIcon"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: "20px" }}
                    >
                      {showPassword ? "visibility_off" : "visibility"}
                    </span>
                  </span>

                  {formik.touched.password && formik.errors.password && (
                    <p>{formik.errors.password}</p>
                  )}
                </div>
              </div>

              <div className="delSigninRemember">
                <div className="delSigninRememberInputs">
                  <input type="checkbox" id="rememberDel" name="rememberDel" />
                  <label htmlFor="rememberDel">Remember me</label>
                </div>
                <span className="delForgotPassword">Forgot password?</span>
              </div>

              <button type="submit" className="delSigninBtn">
                Sign in
              </button>
            </form>

            <p className="delSigninBottom">
              Don't have an account?{" "}
              <Link
                to="/partner/signup"
                style={{ textDecoration: "none", color: "#0F5948" }}
              >
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerSignin;
