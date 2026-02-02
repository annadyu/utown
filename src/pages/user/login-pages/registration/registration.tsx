import "./registration.scss"
import { useForm } from "react-hook-form";
import { NavLink } from "react-router-dom";
import { phoneFormat } from "../../user-components/check-phone";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { backButton } from "../../user-components/back-button";
import { code } from "../../../../services/api/auth.api";

const UserRegistration = () => {
  type RegisterFormData = {
    username: string;
    password: string;
    passwordRepeat: string;
  };

  const [showPassword, setShowPassword] = useState(false);
  const [showRepeat, setShowRepeat] = useState(false);
  const navigate = useNavigate();
  const goBack = backButton();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    // setError,
    // clearErrors,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      password: "",
      passwordRepeat: "",
      username: "",
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      await code(data.username);
      navigate("/auth/verification", {
        state: {
          username: data.username,
          password: data.password,
        },
      });
    } catch (error) {
      console.log(error);
    }
  };

  const checkPhoneNumber = async (username: string) => {
    if (!/^010-\d{4}-\d{4}$/.test(username)) return;
    // try {
    //   const data = await response.data;
    //   if (!data) {
    //     setError("username", {
    //       type: "manual",
    //       message: "This phone number is already registered",
    //     });
    //   } else {
    //     clearErrors("username");
    //   }
    // } catch (error) {
    //   console.log(error);
    // }
  };

  return (
    <div className="registration container">
      <button onClick={goBack}>
        <header>
          <img
            className="back-btn--black"
            src="/src/assets/icons/arrow-left.svg"
            alt=""
          />
        </header>
      </button>
      <form
        className="registration-form"
        method="POST"
        onSubmit={handleSubmit(onSubmit)}
      >
        <h1 className="user-title">User Registration</h1>
        <p className="instruction">
          Register to access all the benefits of the app
        </p>
        <div className="registration-input">
          <label htmlFor="password" className="form-label">
            Phone number
          </label>
          <div
            className={`password-wrapper ${errors.username ? "invalid" : ""}`}
          >
            <input
              className={`form-input registration-input--phone ${
                errors.username ? "invalid" : ""
              }`}
              type="tel"
              inputMode="numeric"
              {...register("username", {
                required: "number is required",
                pattern: {
                  value: /^010-\d{4}-\d{4}$/,
                  message: "Phone number must be 010-XXXX-XXXX",
                },
                onBlur: async (e) => {
                  await checkPhoneNumber(e.target.value);
                },
                onChange: (e) => {
                  const formatted = phoneFormat(e.target.value);
                  setValue("username", formatted, { shouldValidate: true });
                },
              })}
              placeholder="Phone Number"
            />
            <svg
              className="call"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M22.5 18.6c0 .4-.1.8-.3 1.2s-.4.7-.7 1.1c-.5.6-1.1 1-1.8 1.3-.7.3-1.4.4-2.1.4-1.1 0-2.3-.3-3.5-.8-1.2-.5-2.5-1.2-3.7-2.1-1.2-.9-2.4-1.9-3.5-3-1.1-1.1-2.1-2.3-3-3.5-.9-1.2-1.6-2.4-2.1-3.7-.5-1.2-.8-2.4-.8-3.5 0-.7.1-1.4.4-2.1.3-.7.7-1.3 1.3-1.8.7-.7 1.5-1 2.3-1 .3 0 .6.1.9.2.3.1.5.3.7.6l2.5 3.5c.2.3.3.5.4.8s.2.5.2.7c0 .3-.1.6-.2.8-.2.3-.4.5-.7.8l-.8.9c-.1.1-.2.2-.2.4s0 .3.1.5c.2.4.5.8 1 1.4s1 1.1 1.6 1.7 1.1 1.1 1.7 1.6 1 .8 1.4 1c.2.1.3.1.5.1s.3-.1.4-.2l.8-.8c.3-.3.5-.5.8-.7.3-.2.5-.2.8-.2.2 0 .4 0 .6.1s.5.2.8.4l3.6 2.5c.3.2.5.4.6.7.1.3.2.6.2.9z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeMiterlimit="10"
              />
            </svg>
            {errors.username && (
              <p className="error">{errors.username.message}</p>
            )}
          </div>
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <div
            className={`password-wrapper ${errors.password ? "invalid" : ""}`}
          >
            <input
              className={`form-input registration-input--pass ${
                errors.password ? "invalid" : ""
              }`}
              type={showPassword ? "text" : "password"}
              {...register("password", {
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
              placeholder="Password"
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
            {errors.password && (
              <p className="error">{errors.password.message}</p>
            )}
            <button
              className={`show-password ${showPassword ? "active" : ""}`}
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              <svg
                width="29"
                height="29"
                viewBox="0 0 29 29"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="14.5"
                  cy="14.5"
                  r="4.32"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14.5 24.5C18.76 24.5 22.73 22 25.5 17.62c1.09-1.7 1.09-4.56 0-6.27C22.73 7 18.76 4.5 14.5 4.5S6.26 7 3.49 11.35c-1.09 1.7-1.09 4.56 0 6.27C6.26 22 10.23 24.5 14.5 24.5z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
          <div
            className={`password-wrapper ${
              errors.passwordRepeat ? "invalid" : ""
            }`}
          >
            <input
              type={showRepeat ? "text" : "password"}
              className={`form-input registration-input--pass ${
                errors.passwordRepeat ? "invalid" : ""
              }`}
              {...register("passwordRepeat", {
                required: "Repeat password is required",
                validate: (value) =>
                  value === watch("password") || "Passwords do not match",
              })}
              placeholder="Repeat password"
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
            {errors.passwordRepeat && (
              <p className="error">{errors.passwordRepeat.message}</p>
            )}

            <button
              className={`show-repeat ${showRepeat ? "active" : ""}`}
              type="button"
              onClick={() => setShowRepeat((prev) => !prev)}
            >
              <svg
                width="29"
                height="29"
                viewBox="0 0 29 29"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="14.5"
                  cy="14.5"
                  r="4.32"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14.5 24.5C18.76 24.5 22.73 22 25.5 17.62c1.09-1.7 1.09-4.56 0-6.27C22.73 7 18.76 4.5 14.5 4.5S6.26 7 3.49 11.35c-1.09 1.7-1.09 4.56 0 6.27C6.26 22 10.23 24.5 14.5 24.5z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
        <button
          className="login-btn registration-btn"
          type="submit"
          disabled={!isValid}
        >
          Get Code
        </button>
        <NavLink className="forgot-password" to="/auth/login">
          Already have an account?
        </NavLink>
      </form>
      <p className="registration-agree">
        By registering, you agree to the Terms of Service and Privacy <br />{" "}
        Policy, as well as the Cookie Policy.
      </p>
    </div>
  );
};

export default UserRegistration;
