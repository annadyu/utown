import "./acc-delite.scss";
import { useForm } from "react-hook-form";
import axios from "axios";
import { LoginUser } from "../../../../services/zustand";
import { deliteAccount } from "../../../../services/api/auth.api";
import { backButton } from "../../user-components/back-button";
import UserFooter from "../../user-components/user-footer/user-footer";
import { useNavigate } from "react-router-dom";

const DeliteAccount = () => {
  const goBack = backButton();
  const navigate = useNavigate();
  const { clearUser } = LoginUser();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      password: "",
    },
  });

  const onSubmit = async (data: { password: string }) => {
    const { password } = data;
    try {
      await deliteAccount(password);
      clearUser()
      navigate("/");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.log("DATA:", error.response?.data);

        const message = error.response?.data?.message || "Invalid password";

        setError("password", {
          type: "manual",
          message,
        });
      } else {
        console.log("Unexpected error", error);
      }
    }
  };

  return (
    <div className="container delite">
      <header className="">
        <button onClick={goBack}>
          <img src="/src/assets/icons/arrow-left.svg" alt="" />
        </button>
        <img className="logo" src="/src/assets/icons/logo-color.svg" alt="" />
      </header>
      <div className="delite-container">
        <form method="POST" onSubmit={handleSubmit(onSubmit)}>
          <h1>Confirm</h1>
          <p className="instruction">Confirm your password to delite account</p>
          <div className="input">
            <label className="label">Password</label>
            <input
              className={`newpass-input ${errors.password ? "invalid" : ""}`}
              type="password"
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
              placeholder="Enter your password"
            />
            {errors.password && (
              <p className="error">{errors.password.message}</p>
            )}
          </div>
          <button className="login-btn">Confirm</button>
        </form>
      </div>
      <UserFooter />
    </div>
  );
};

export default DeliteAccount;
