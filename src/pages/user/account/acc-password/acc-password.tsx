import "./acc-password.scss";
import { useForm } from "react-hook-form";
import { backButton } from "../../user-components/back-button";
import type { ChangePassForLogined } from "../../../../services/types";
import { changePassForLogined } from "../../../../services/api/auth.api";
import axios from "axios";

const AccPasswordEdit = () => {
  const goBack = backButton();

  const {
    register,
    handleSubmit,
    setError,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: ChangePassForLogined) => {
    const { oldPassword, newPassword, confirmPassword } = data;

    try {
       await changePassForLogined(
        oldPassword,
        newPassword,
        confirmPassword
      );
    } catch  (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.log("DATA:", error.response?.data);

        const message =
          error.response?.data?.message || "Invalid password";

        setError("oldPassword", {
          type: "manual",
          message,
        });
      } else {
        console.log("Unexpected error", error);
      }
    }
  };

  return (
    <div>
      <div className="container acc-edit">
        <header className="">
          <button onClick={goBack}>
            <img src="/src/assets/icons/arrow-left.svg" alt="" />
          </button>
          <img className="logo" src="/src/assets/icons/logo-color.svg" alt="" />
        </header>
        <form method="POST" onSubmit={handleSubmit(onSubmit)}>
          <h1>Personal Information</h1>
          <div className="inputs-box">
            <div className="input">
              <label className="label">Password</label>
              <input
                className={`newpass-input ${errors.oldPassword ? "invalid" : ""}`}
                type="password"
                {...register("oldPassword", {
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
              {errors.oldPassword && (
                <p className="error">{errors.oldPassword.message}</p>
              )}
            </div>
            <div className="input">
              <label className="label">New Password</label>
              <input
                className={`newpass-input ${
                  errors.newPassword ? "invalid" : ""
                }`}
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
              {errors.newPassword && (
                <p className="error">{errors.newPassword.message}</p>
              )}
            </div>
            <div className="input repeat-box">
              <label>Repeat Password</label>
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
              {errors.confirmPassword && (
                <p className="error">{errors.confirmPassword.message}</p>
              )}
            </div>
          </div>
          <button className="login-btn">Save</button>
        </form>
      </div>
    </div>
  );
};

export default AccPasswordEdit;
