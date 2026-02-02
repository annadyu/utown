import "./login.scss";
import { useForm } from "react-hook-form";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { LoginUser } from "../../../../services/zustand";
import { backButton } from "../../user-components/back-button";
import { login } from "../../../../services/api/auth.api";
import { phoneFormat } from "../../user-components/check-phone";
import axios from "axios";

const UserLogin = () => {
  type LoginFormData = {
    username: string;
    password: string;
  };

  const navigate = useNavigate();
  const { setUser } = LoginUser();
  const goBack = backButton();

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      password: "",
      username: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    const { username, password } = data;
    try {
      const response = await login(username, password);
      const responseData = response.data;
      setUser(responseData);
      console.log(responseData);
      const roles = responseData.user.roles;

      if (roles.includes("CLIENT")) {
        navigate("/user/main");
        return;
      }

      if (roles.includes("RESTAURATEUR")) {
        navigate("/business/main");
        return;
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.log("DATA:", error.response?.data);

        const message =
          error.response?.data?.message || "Invalid username or password";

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
    <div className="login container">
      <header>
        <button onClick={goBack}>
          <img
            className="back-btn--black"
            src="/src/assets/icons/arrow-left.svg"
            alt=""
          />
        </button>
      </header>
      <img className="big-logo" src="/src/assets/icons/big-logo.jpg" alt="" />
      <form
        className="login-form"
        method="POST"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="login-input">
          <input
            {...register("username", {
              required: "number is required",
              pattern: {
                value: /^010-\d{4}-\d{4}$/,
                message: "Phone number must be 010-XXXX-XXXX",
              },
              onChange: (e) => {
                const formatted = phoneFormat(e.target.value);
                setValue("username", formatted, { shouldValidate: true });
              },
            })}
            placeholder="Phone Number"
          />
          {errors.username && (
            <p className="error">{errors.username.message}</p>
          )}
          <input
            type="password"
            {...register("password", {
              required: "password is required",
            })}
            placeholder="Password"
          />
          {errors.password && (
            <p className="error">{errors.password.message}</p>
          )}
        </div>
        <button className="login-btn" type="submit">
          Log in
        </button>
        <NavLink className="forgot-password" to="/auth/recover-password">
          Forgot password? Recover
        </NavLink>
      </form>
    </div>
  );
};

export default UserLogin;
