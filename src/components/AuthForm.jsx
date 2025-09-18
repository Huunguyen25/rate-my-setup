import { useState } from "react";
import { supabase } from "../client";
import { useNavigate } from "react-router-dom";
import "./AuthForm.css";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

const AuthForm = ({ isLogin, toggleFormMode }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const navigate = useNavigate();
  const handleToggleVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    setLoading(true);
    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email: email,
          password: password,
        });
        if (error) setMessage(error.message);
        else {
          setVariablesDefault();
          navigate("/");
        }
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: email,
          password: password,
          options: {
            data: {
              username: username,
            },
          },
        });
        if (error) {
          setMessage(error.message);
        } else {
          setMessage(
            "Success! Please check your email for a verification link."
          );
          navigate("/");
          setVariablesDefault();
        }
      }
    } catch (err) {
      setMessage(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };
  const handleToggleMode = () => {
    setVariablesDefault();
    toggleFormMode();
  };
  const setVariablesDefault = () => {
    setEmail("");
    setPassword("");
    setUsername("");
    setMessage("");
  };
  return (
    <div className="auth-form">
      <div className="auth-form-outer">
        <div className="auth-form-container">
          <div className="auth-form-inner">
            <form className="input-form" onSubmit={handleSubmit}>
              <h3>{isLogin ? "Login" : "Create an Account"}</h3>
              <br></br>
              {message && <span>{message}</span>}
              {isLogin ? (
                <div className="form-inner">
                  <h6>Email address</h6>
                  <input
                    autoComplete="username"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <h6>Password</h6>
                  <div className="password-input-container">
                    <input
                      autoComplete="current-password"
                      type={isPasswordVisible ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <span
                      className="password-toggle-icon"
                      onClick={handleToggleVisibility}
                    >
                      {isPasswordVisible ? <FaEye /> : <FaEyeSlash />}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="form-inner">
                  <h6>Email address</h6>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <h6>Password</h6>
                  <div className="password-input-container">
                    <input
                      autoComplete="current-password"
                      type={isPasswordVisible ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <span
                      className="password-toggle-icon"
                      onClick={handleToggleVisibility}
                    >
                      {isPasswordVisible ? <FaEye /> : <FaEyeSlash />}
                    </span>
                  </div>
                  <h6>Choose a username</h6>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
              )}
              <button
                className="auth-submit-form"
                disabled={loading}
                type="submit"
              >
                {isLogin ? "Login" : "Sign Up"}
              </button>
            </form>
            <button
              className="recovery-btn auth-form-hyper"
              onClick={() => navigate("/login/recovery")}
            >
              Forgot your password?
            </button>
            <button
              className="toggle-login-btn auth-form-hyper"
              onClick={handleToggleMode}
            >
              {isLogin ? "Need an account? Sign Up" : "Have an account? Login"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AuthForm;
