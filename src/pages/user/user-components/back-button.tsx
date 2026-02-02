import { useNavigate } from "react-router-dom";

export const backButton = () => {
  const navigate = useNavigate();

  return () => navigate(-1);
};
