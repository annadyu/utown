import "./business-header.scss";
import { backButton } from "../../../user/user-components/back-button";

const BusinessHeader = () => {
  const goBack = backButton();
  return (
    <header className="business-header">
      <button onClick={goBack}>
        <img src="/src/assets/icons/Back-Button.svg" alt="" />
      </button>
      <img src="/src/assets/icons/Header-Text.svg" alt="header" />
    </header>
  );
};

export default BusinessHeader;
