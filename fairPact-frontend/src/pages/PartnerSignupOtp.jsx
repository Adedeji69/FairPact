import React, { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "../styles/PartnerSignupOtp.css";
import logo from "../assets/logo.png";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const PartnerSignupOtp = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // The partner signup page sends the email when it opens this page
  const email = location.state ? location.state.email : "";

  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [seconds, setSeconds] = useState(() => {
    const expiryTime = localStorage.getItem("partnerResendExpiry");

    if (!expiryTime) return 0;

    return Math.max(0, Math.ceil((Number(expiryTime) - Date.now()) / 1000));
  });
  const inputsRef = useRef([]);

  // Opened directly without signing up? Send them back.
  // useEffect(() => {
  //   if (!email) {
  //     navigate("/partner/signup");
  //   }
  // }, [email, navigate]);

  // Countdown for the resend button
  useEffect(() => {
    if (seconds <= 0) return;

    const timer = setInterval(() => {
      const expiryTime = Number(localStorage.getItem("partnerResendExpiry"));

      const remaining = Math.max(
        0,
        Math.ceil((expiryTime - Date.now()) / 1000),
      );

      setSeconds(remaining);

      if (remaining === 0) {
        localStorage.removeItem("partnerResendExpiry");
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [seconds]);

  const getErrorMessage = (err) => {
    const data = err.response ? err.response.data : null;
    if (typeof data === "string") return data;
    if (data && data.error) return data.error;
    return "Something went wrong. Please try again.";
  };

  const handleChange = (index, value) => {
    const digit = value.replace(/[^0-9]/g, "").slice(-1);
    const newDigits = [...digits];
    newDigits[index] = digit;
    setDigits(newDigits);
    setError("");
    if (digit && index < 5) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && digits[index] === "" && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/[^0-9]/g, "")
      .slice(0, 6);
    const newDigits = ["", "", "", "", "", ""];
    for (let i = 0; i < pasted.length; i++) {
      newDigits[i] = pasted[i];
    }
    setDigits(newDigits);
    const next = pasted.length < 6 ? pasted.length : 5;
    inputsRef.current[next].focus();
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    const code = digits.join("");

    if (code.length < 6) {
      setError("Enter the 6-digit code");
      return;
    }

    setLoading(true);
    setError("");
    try {
      await axios.post(`${API_URL}/partners/verify-otp`, { email, otp: code });
      navigate("/partner/signin");
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setMessage("");
    try {
      await axios.post(`${API_URL}/partners/resend-otp`, { email });
      setMessage("A new code has been sent to your email.");
      setDigits(["", "", "", "", "", ""]);

      
      const expiryTime = Date.now() + 30 * 1000;

      localStorage.setItem("partnerResendExpiry", expiryTime.toString());

      setSeconds(30);
      inputsRef.current[0].focus();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="otpPage">
      <div className="otpCard">
        <img src={logo} alt="logo" className="otpLogo" />

        <h2>Verify your email</h2>
        <p className="otpSub">
          We sent a 6-digit code to <b>{email}</b>. It expires in 10 minutes.
        </p>

        <form onSubmit={handleVerify}>
          <div className="otpInputs">
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputsRef.current[index] = el)}
                className="otpBox"
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? "one-time-code" : "off"}
                maxLength={1}
                value={digit}
                autoFocus={index === 0}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
              />
            ))}
          </div>

          {error && <p className="otpError">{error}</p>}
          {message && <p className="otpMessage">{message}</p>}

          <button type="submit" className="otpBtn" disabled={loading}>
            {loading ? "Verifying..." : "Verify"}
          </button>
        </form>

        <p className="otpResend">
          Didn't get the code?{" "}
          {seconds > 0 ? (
            <span>Resend in {seconds}s</span>
          ) : (
            <button
              type="button"
              className="otpResendBtn"
              onClick={handleResend}
            >
              Resend code
            </button>
          )}
        </p>

        <p className="otpBack">
          Wrong email? <Link to="/partner/signup">Go back</Link>
        </p>
      </div>
    </div>
  );
};

export default PartnerSignupOtp;
