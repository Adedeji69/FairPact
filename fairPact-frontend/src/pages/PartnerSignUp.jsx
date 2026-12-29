import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/PartnerSignUp.css";
import logo from "../assets/logo.png";
import * as Yup from "yup";
import { useFormik } from "formik";
import axios from "axios";

const PartnerSignUp = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const deliverySignupSchema = Yup.object({
    partnerType: Yup.string()
      .oneOf(["individual", "company"])
      .required("Please select a partner type"),

    fullName: Yup.string().when("partnerType", {
      is: "individual",
      then: (schema) =>
        schema
          .trim()
          .min(2, "Name is too short")
          .required("Full name is required"),
      otherwise: (schema) => schema.notRequired(),
    }),

    companyName: Yup.string().when("partnerType", {
      is: "company",
      then: (schema) =>
        schema
          .trim()
          .min(2, "Company name is too short")
          .required("Company name is required"),
      otherwise: (schema) => schema.notRequired(),
    }),

    email: Yup.string()
      .trim()
      .email("Enter a valid email address")
      .required("Email is required"),

    phone: Yup.string()
      .matches(
        /^0[789][01]\d{8}$/,
        "Enter a valid 11-digit Nigerian phone number",
      )
      .required("Phone number is required"),

    state: Yup.string().required("Please select your state"),

    city: Yup.string().trim().required("City is required"),

    password: Yup.string()
      .matches(
        /^(?=.*[A-Z])(?=.*\d).{8,}$/,
        "Must be 8 or more characters, with an uppercase letter and a number",
      )
      .required("Password is required"),

    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "Passwords do not match")
      .required("Please confirm your password"),
  });

  const formik = useFormik({
    initialValues: {
      partnerType: "individual",
      fullName: "",
      companyName: "",
      email: "",
      phone: "",
      state: "",
      city: "",
      password: "",
      confirmPassword: "",
    },

    validationSchema: deliverySignupSchema,

    onSubmit: async (values, { setStatus }) => {
      setStatus("");

      const payload = {
        partnerType: values.partnerType,
        email: values.email,
        phone: values.phone,
        state: values.state,
        city: values.city,
        password: values.password,
        confirmPassword: values.confirmPassword,
      };

      if (values.partnerType === "individual") {
        payload.fullName = values.fullName.trim();
      } else {
        payload.companyName = values.companyName.trim();
      }

      try {
        await axios.post("http://localhost:5000/partners/signup", payload);
        navigate("/partner/signup/verify-otp", {
          state: {
            email: values.email,
          },
        });
        console.log("sign up successful");
      } catch (error) {
        console.error(
          "Partner sign up failed:",
          error.response?.status,
          error.response?.data || error.message,
        );

        setStatus(
          error.response?.data?.error || "Sign up failed. Please try again.",
        );
      }
    },
  });

  const isCompany = formik.values.partnerType === "company";
  const nameField = isCompany ? "companyName" : "fullName";

  return (
    <div className="deliverySignupPage">
      <div className="deliverySignupBox">
        <div className="deliveryLeft">
          <div className="deliveryLogo">
            <img src={logo} alt="logo" />
          </div>

          <p className="deliveryPortalLabel">Logistics Partner</p>

          <div className="deliveryLeftTop">
            <h2>
              Become a Fair<span style={{ color: "#0F5948" }}>Pact</span>{" "}
              Delivery Partner
            </h2>

            <p>
              Register as an individual rider or logistics company and manage
              deliveries for fairPact escrow.
            </p>
          </div>

          <div className="deliveryLeftMiddle">
            <div className="deliveryFeat">
              <div className="deliveryIcon">
                <span
                  className="material-symbols-outlined"
                  style={{ color: "#0f6e56", fontSize: "30px" }}
                >
                  delivery_truck_speed
                </span>
              </div>

              <div className="deliveryFeatText">
                <h5>Flexible Opportunities</h5>
                <p>Take delivery jobs in your service areas.</p>
              </div>
            </div>

            <div className="deliveryFeat">
              <div className="deliveryIcon">
                <span
                  className="material-symbols-outlined"
                  style={{ color: "#0f6e56", fontSize: "30px" }}
                >
                  verified
                </span>
              </div>

              <div className="deliveryFeatText">
                <h5>Verified & Trusted</h5>
                <p>Get verified and build your reputation.</p>
              </div>
            </div>

            <div className="deliveryFeat">
              <div className="deliveryIcon">
                <span
                  className="material-symbols-outlined"
                  style={{ color: "#0f6e56", fontSize: "30px" }}
                >
                  payments
                </span>
              </div>

              <div className="deliveryFeatText">
                <h5>Timely Earnings</h5>
                <p>Get paid for completed deliveries, on time.</p>
              </div>
            </div>
          </div>

          <div className="deliveryLeftBottom">
            <h5>FAIRPACT &bull; SECURE TRANSACTION, FAIR OUTCOMES</h5>
          </div>
        </div>

        <div className="deliveryRight">
          <div className="deliveryCard">
            <div className="deliveryMobileLogo">
              <img src={logo} alt="logo" />
            </div>

            <div className="deliverySignupText">
              <h2>Create Logistics Account</h2>
              <p>Set up your logistics partner account.</p>
            </div>

            <form onSubmit={formik.handleSubmit} noValidate>
              <div className="deliveryInputField">
                <label>Partner Type</label>

                <div className="partnerTypeWrapper">
                  <div
                    className={`partnerTypeCard ${
                      !isCompany ? "activePartner" : ""
                    }`}
                    onClick={() =>
                      formik.setFieldValue("partnerType", "individual")
                    }
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: "24px", color: "#0f6e56" }}
                    >
                      directions_bike
                    </span>

                    <div>
                      <p className="partnerTypeTitle">Individual Rider</p>
                      <p className="partnerTypeDesc">
                        I deliver orders personally
                      </p>
                    </div>
                  </div>

                  <div
                    className={`partnerTypeCard ${
                      isCompany ? "activePartner" : ""
                    }`}
                    onClick={() =>
                      formik.setFieldValue("partnerType", "company")
                    }
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: "24px", color: "#0f6e56" }}
                    >
                      business
                    </span>

                    <div>
                      <p className="partnerTypeTitle">Logistics Company</p>
                      <p className="partnerTypeDesc">
                        I represent a logistics business
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="deliveryInputField">
                <label htmlFor={nameField}>
                  {isCompany ? "Company Name" : "Full Name"}
                </label>

                <div className="deliveryInputWrapper">
                  <span className="material-symbols-outlined deliveryInputIcon">
                    {isCompany ? "business" : "person"}
                  </span>

                  <input
                    type="text"
                    id={nameField}
                    placeholder={
                      isCompany
                        ? "Enter your company name"
                        : "Enter your full name"
                    }
                    {...formik.getFieldProps(nameField)}
                  />
                </div>

                {formik.touched[nameField] && formik.errors[nameField] && (
                  <p className="deliveryError">{formik.errors[nameField]}</p>
                )}
              </div>

              <div className="deliveryInputField">
                <label htmlFor="email">Email Address</label>

                <div className="deliveryInputWrapper">
                  <span className="material-symbols-outlined deliveryInputIcon">
                    mail
                  </span>

                  <input
                    type="email"
                    id="email"
                    placeholder="Enter your email address"
                    {...formik.getFieldProps("email")}
                  />
                </div>

                {formik.touched.email && formik.errors.email && (
                  <p className="deliveryError">{formik.errors.email}</p>
                )}
              </div>

              <div className="deliveryInputField">
                <label htmlFor="phone">Phone Number</label>

                <div className="deliveryPhoneWrapper">
                  <input
                    name="phone"
                    type="tel"
                    id="phone"
                    inputMode="numeric"
                    maxLength={11}
                    placeholder="Enter Your Phone Number"
                    value={formik.values.phone}
                    onBlur={formik.handleBlur}
                    onChange={(e) => {
                      const value = e.target.value.replace(/[^0-9]/g, "");
                      formik.setFieldValue("phone", value);
                    }}
                  />
                </div>

                {formik.touched.phone && formik.errors.phone && (
                  <p className="deliveryError">{formik.errors.phone}</p>
                )}
              </div>

              <div className="deliveryFormRow">
                <div className="deliveryInputField">
                  <label htmlFor="state">State</label>

                  <div className="deliveryInputWrapper">
                    <span className="material-symbols-outlined deliveryInputIcon">
                      location_on
                    </span>

                    <select id="state" {...formik.getFieldProps("state")}>
                      <option value="">Select your state</option>
                      <option value="abia">Abia</option>
                      <option value="adamawa">Adamawa</option>
                      <option value="akwa-ibom">Akwa Ibom</option>
                      <option value="anambra">Anambra</option>
                      <option value="bauchi">Bauchi</option>
                      <option value="bayelsa">Bayelsa</option>
                      <option value="benue">Benue</option>
                      <option value="borno">Borno</option>
                      <option value="cross-river">Cross River</option>
                      <option value="delta">Delta</option>
                      <option value="ebonyi">Ebonyi</option>
                      <option value="edo">Edo</option>
                      <option value="ekiti">Ekiti</option>
                      <option value="enugu">Enugu</option>
                      <option value="gombe">Gombe</option>
                      <option value="imo">Imo</option>
                      <option value="jigawa">Jigawa</option>
                      <option value="kaduna">Kaduna</option>
                      <option value="kano">Kano</option>
                      <option value="katsina">Katsina</option>
                      <option value="kebbi">Kebbi</option>
                      <option value="kogi">Kogi</option>
                      <option value="kwara">Kwara</option>
                      <option value="lagos">Lagos</option>
                      <option value="nasarawa">Nasarawa</option>
                      <option value="niger">Niger</option>
                      <option value="ogun">Ogun</option>
                      <option value="ondo">Ondo</option>
                      <option value="osun">Osun</option>
                      <option value="oyo">Oyo</option>
                      <option value="plateau">Plateau</option>
                      <option value="rivers">Rivers</option>
                      <option value="sokoto">Sokoto</option>
                      <option value="taraba">Taraba</option>
                      <option value="yobe">Yobe</option>
                      <option value="zamfara">Zamfara</option>
                      <option value="fct">FCT Abuja</option>
                    </select>
                  </div>

                  {formik.touched.state && formik.errors.state && (
                    <p className="deliveryError">{formik.errors.state}</p>
                  )}
                </div>

                <div className="deliveryInputField">
                  <label htmlFor="city">City</label>

                  <div className="deliveryInputWrapper">
                    <span className="material-symbols-outlined deliveryInputIcon">
                      location_city
                    </span>

                    <input
                      type="text"
                      id="city"
                      placeholder="Enter your city"
                      {...formik.getFieldProps("city")}
                    />
                  </div>

                  {formik.touched.city && formik.errors.city && (
                    <p className="deliveryError">{formik.errors.city}</p>
                  )}
                </div>
              </div>

              <div className="deliveryInputField">
                <label htmlFor="password">Password</label>

                <div className="deliveryPasswordWrapper">
                  <span className="material-symbols-outlined deliveryInputIcon">
                    lock
                  </span>

                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    placeholder="Create a password (Min 8)"
                    {...formik.getFieldProps("password")}
                  />

                  <span
                    className="deliveryEyeIcon"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <span className="material-symbols-outlined">
                      {showPassword ? "visibility_off" : "visibility"}
                    </span>
                  </span>
                </div>

                {formik.touched.password && formik.errors.password && (
                  <p className="deliveryError">{formik.errors.password}</p>
                )}
              </div>

              <div className="deliveryInputField">
                <label htmlFor="confirmPassword">Confirm Password</label>

                <div className="deliveryPasswordWrapper">
                  <span className="material-symbols-outlined deliveryInputIcon">
                    lock
                  </span>

                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    id="confirmPassword"
                    placeholder="Confirm your password"
                    {...formik.getFieldProps("confirmPassword")}
                  />

                  <span
                    className="deliveryEyeIcon"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <span className="material-symbols-outlined">
                      {showConfirmPassword ? "visibility_off" : "visibility"}
                    </span>
                  </span>
                </div>

                {formik.touched.confirmPassword &&
                  formik.errors.confirmPassword && (
                    <p className="deliveryError">
                      {formik.errors.confirmPassword}
                    </p>
                  )}
              </div>

              {formik.status && (
                <p className="deliveryError">{formik.status}</p>
              )}

              <button
                type="submit"
                className="deliverySignupBtn"
                disabled={formik.isSubmitting}
              >
                {formik.isSubmitting ? "Creating account..." : "Create Account"}
              </button>
            </form>

            <p className="deliverySignupBottom">
              Already have an account?{" "}
              <Link
                to="/partner/signin"
                style={{ textDecoration: "none", color: "#0F5948" }}
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PartnerSignUp;
