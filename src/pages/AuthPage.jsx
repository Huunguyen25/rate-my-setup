import { useState } from "react";
import AuthForm from "../components/AuthForm";
import "./AuthPage.css";
const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const toggleFormMode = () => {
    setIsLogin((prevState) => !prevState);
  };
  return (
    <div className="auth-page">
      <AuthForm isLogin={isLogin} toggleFormMode={toggleFormMode} />
    </div>
  );
};

export default AuthPage;
