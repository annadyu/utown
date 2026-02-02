import "./reset.scss"
import { useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { backButton } from "../../user-components/back-button";
import { Timer } from "../../user-components/timer";
import { code } from "../../../../services/api/auth.api";

type ResetCodeForm = {
  code: string[];
};

const ResetCode = () => {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      code: ["", "", "", ""],
    },
  });

  const navigate = useNavigate();
  const goBack = backButton();
  const location = useLocation();
  const { username } = location.state || {};

  const newCode = async () => {
    try {
      await code(username);
    } catch (error) {
      console.log(error);
    }
  };

  const onSubmit = (data: ResetCodeForm) => {
    const fullCode = data.code.join("");

    navigate("/auth/new-pass", {
      state: {
        username,
        code: fullCode,
      },
    });
  };

  return (
    <div className="reset container">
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
        <h1 className="user-title">Password reset code</h1>
        <p className="instruction">
          We have sent the password reset code to your phone number
        </p>
        <div className="inputs">
          <div className="verification-inputs">
            {[0, 1, 2, 3,4 ,5].map((i) => (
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
        </div>
        <div className="verification-details">
          <div className="timer">
            <Timer />
          </div>
          <button onClick={newCode}>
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

export default ResetCode;
