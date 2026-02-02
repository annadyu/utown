import "./info.scss";
import AccountHeader from "../../user-components/acc-header/acc-header";
import UserFooter from "../../user-components/user-footer/user-footer";

const Info = () => {
  return (
    <div className="container info">
      <AccountHeader />
      <div className="info-container">
        <h1>Information</h1>
        <ul>
          <li>
            <div className="info-box">
              <h5>Privacy Policy</h5>
              <img src="/src/assets/icons/arrow-right-white.svg" alt="" />
            </div>
          </li>
          <li>
            <div className="info-box">
              <h5>Terms of Use</h5>
              <img src="/src/assets/icons/arrow-right-white.svg" alt="" />
            </div>
          </li>
          <li>
            <div className="info-box">
              <h5>Disclaimer</h5>
              <img src="/src/assets/icons/arrow-right-white.svg" alt="" />
            </div>
          </li>
        </ul>
      </div>
      <UserFooter />
    </div>
  );
};

export default Info;
