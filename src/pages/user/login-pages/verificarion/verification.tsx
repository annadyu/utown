import "./verification.scss";
import { useState } from "react";
import { backButton } from "../../user-components/back-button";
import { code, signup } from "../../../../services/api/auth.api";
import { useLocation, useNavigate } from "react-router-dom";
import { LoginUser } from "../../../../services/zustand";
import { Timer } from "../../user-components/timer";
import { useForm } from "react-hook-form";
import axios from "axios";

type VerificationFormData = {
  code: string[];
};
const Verification = () => {
  const [pendingUser, setPendingUser] = useState(null);
  const { register, handleSubmit, setError } = useForm<VerificationFormData>({
    defaultValues: {
      code: ["", "", "", ""],
    },
  });

  const { setUser } = LoginUser();
  const navigate = useNavigate();
  const [showWindow, setShowWindow] = useState(false);
  const goBack = backButton();
  const location = useLocation();
  const { username, password } = location.state || {};

  const SendAgain = async () => {
    try {
      await code(username);
    } catch (error) {
      console.log(error);
    }
  };

  const onOk = () => {
    if (pendingUser) {
      setUser(pendingUser);
    }
    navigate("/user/main");
    setShowWindow(false);
  };

  const onSubmit = async () => {
    // const verificationCode = data.code.join("");
    try {
      const response = await signup(
        username,
        password,
        "user",
        "user",
        "CLIENT"
      );
      setShowWindow(true);
      setPendingUser(response.data);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("DATA:", error.response?.data);

        const message =
          error.response?.data?.message ||
          "This phone number is already registered";

        setError("code", {
          type: "manual",
          message,
        });
      }
    }
  };

  return (
    <div className={`verification ${showWindow ? "active" : ""}`}>
      {showWindow ? (
        <div className="success-reset">
          <span></span>
          <img src="/src/assets/images/Frame 51087.jpg" alt="" />
          <h2>
            Password successfully <br />
            reset
          </h2>
          <p className="instruction">
            You can now log in with your new password
          </p>
          <button className="ok-btn" onClick={() => onOk()}>
            OK
          </button>
        </div>
      ) : (
        ""
      )}
      <header>
        <button onClick={goBack}>
          <img
            className="back-btn--black"
            src="/src/assets/icons/arrow-left.svg"
            alt=""
          />
        </button>
      </header>
      <form method="POST" onSubmit={handleSubmit(onSubmit)}>
        <h1 className="user-title">Verification Code</h1>
        <p className="instruction">Enter the verification code sent via SMS</p>
        <div className="verification-inputs">
          {[0, 1, 2, 3].map((i) => (
            <input
              key={i}
              type="tel"
              maxLength={1}
              className="otp-input"
              {...register(`code.${i}`, {
                required: true,
                pattern: /^[0-9]$/,
              })}
            />
          ))}
        </div>
        <div className="verification-details">
          <Timer />
          <button type="button" onClick={SendAgain}>
            <p className="instruction">Didn’t receive the code? Try again</p>
          </button>
        </div>
        <button className="login-btn" type="submit">
          Confirm
        </button>
      </form>
    </div>
  );
};

export default Verification;
