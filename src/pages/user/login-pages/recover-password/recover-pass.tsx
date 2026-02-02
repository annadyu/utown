import "./recover-pass.scss"
import { useForm } from "react-hook-form";
import { backButton } from "../../user-components/back-button";
import { useNavigate } from "react-router-dom";
import { phoneFormat } from "../../user-components/check-phone";
import { code } from "../../../../services/api/auth.api";

type RecoverFormData = {
  username: string;
};

const RecoverPassword = () => {
  const goBack = backButton();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: "",
    },
  });

  const onSubmit = async (data: RecoverFormData) => {
    try {
      
      await code(data.username);
      navigate("/auth/reset-code", {
        state: {
          username: data.username,
        },
      });
    } catch (error) {
      console.log(error);
      // console.log("DATA:", error.response?.data);
    }
  };
  return (
    <div className="container recover">
      <header>
        <button onClick={goBack}>
          <img
            className="back-btn--black"
            src="/src/assets/icons/arrow-left.svg"
            alt=""
          />
        </button>
      </header>
      <form
        className="recover-form"
        method="POST"
        onSubmit={handleSubmit(onSubmit)}
      >
        <h1 className="user-title">Recover password</h1>
        <p className="instruction">
          Enter the phone number you registered <br />
          earlier
        </p>
        <div className="reset-inputs">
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
        </div>
        <button className="login-btn" type="submit">
          Reset password
        </button>
      </form>
    </div>
  );
};

export default RecoverPassword;
