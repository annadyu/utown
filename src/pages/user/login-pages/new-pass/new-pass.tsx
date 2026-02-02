import "./new-pass.scss"
import { backButton } from "../../user-components/back-button";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { reset } from "../../../../services/api/auth.api";
import { LoginUser } from "../../../../services/zustand";
import axios from "axios";

const NewPassword = () => {
  type NewPassFormData = {
    newPassword: string;
    confirmPassword: string;
  };

  const location = useLocation();
  const goBack = backButton();
  const { setUser } = LoginUser();
  const navigate = useNavigate();
  const { username, code } = location.state || {};
  const [showWindow, setShowWindow] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: NewPassFormData) => {
    if (!username || !code) {
      console.error("Missing username or code", { username, code });
      return;
    }
    try {
      console.log("RESET DATA:", {
        username: username,
        code: code,
        newPassword: data.newPassword,
      });

      const response = await reset(username, code, data.newPassword);
      const responseData = response.data;
      setUser(responseData);
      setShowWindow(true);
      navigate("/auth/login");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.log("DATA:", error.response?.data);
      }
    }
  };

  return (
    <div className={`container new-pass ${showWindow ? "active" : ""}`}>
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
          <button className="ok-btn" onClick={() => setShowWindow(false)}>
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
      <h1 className="user-title">New password</h1>
      <p className="instruction">
        Enter a new password to access <br />
        your account
      </p>
      <form
        className="login-form"
        method="POST"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="inputs">
          <label className="label">Password</label>
          <input
            className={`newpass-input ${errors.newPassword ? "invalid" : ""}`}
            type="password"
            {...register("newPassword", {
              required: "password is required",
              minLength: {
                value: 6,
                message: "password must be at least 6 characters",
              },
              maxLength: {
                value: 20,
                message: "password must be under 20 characters",
              },
            })}
            placeholder="Enter your password"
          />
          <svg
            className="locker"
            width="26"
            height="26"
            viewBox="0 0 26 26"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6.5 10.8V8.7C6.5 5.1 7.6 2.2 13 2.2s6.5 2.9 6.5 6.5v2.1"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect
              x="2.2"
              y="10.8"
              width="21.6"
              height="13"
              rx="4.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M17.3 17.3h.01M13 17.3h.01M8.7 17.3h.01"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {errors.newPassword && (
            <p className="error">{errors.newPassword.message}</p>
          )}
          <div className="pass-repeat">
            <input
              className={`newpass-input ${
                errors.confirmPassword ? "invalid" : ""
              }`}
              type="password"
              {...register("confirmPassword", {
                required: "Repeat password is required",
                validate: (value) =>
                  value === watch("newPassword") || "Passwords do not match",
              })}
              placeholder="Enter your password"
            />
            <svg
              className="locker-repeat"
              width="26"
              height="26"
              viewBox="0 0 26 26"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.5 10.8V8.7C6.5 5.1 7.6 2.2 13 2.2s6.5 2.9 6.5 6.5v2.1"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect
                x="2.2"
                y="10.8"
                width="21.6"
                height="13"
                rx="4.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17.3 17.3h.01M13 17.3h.01M8.7 17.3h.01"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {errors.confirmPassword && (
              <p className="error">{errors.confirmPassword.message}</p>
            )}
          </div>
        </div>
        <button className="login-btn">Log in</button>
      </form>
    </div>
  );
};

export default NewPassword;
