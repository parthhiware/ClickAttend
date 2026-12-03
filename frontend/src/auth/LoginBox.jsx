import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import "./LoginBox.css";

function LoginBox() {
  const { handleSignin } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loginError, setLoginError] = useState("");

  const handleOnChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoginError("");
    const { email, password } = formData;
    const result = await handleSignin(email, password);
    if (result?.success === false) {
      setLoginError(result.message);
    }
  };

  return (
    <div className="hero-container">
      <div className="hero-content">
        
        <div className="auth-section">
          <div className="auth-brand">
              <img
                src="/favicon.png"
                alt="ClickAttend logo"
                className="rounded-3 flex-shrink-0"
                style={{ width: "40px", height: "28px", objectFit: "contain" }}
              />
              <span className="fw-bold fs-5 text-dark">ClickAttend</span>
            </div>
          <div className="auth-card">
            <h1>Login</h1>

            <p className="auth-subtitle">
              to your account
            </p>

            <form onSubmit={handleSubmit}>
              {/* Email */}
              <div className="input-group">
                <label htmlFor="email">Email</label>

                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Enter your email"
                  required
                  value={formData.email}
                  onChange={handleOnChange}
                />
              </div>

              {/* Password */}
              <div className="input-group">
                <label htmlFor="password">Password</label>

                <input
                  type="password"
                  name="password"
                  id="password"
                  placeholder="Enter your password"
                  required
                  value={formData.password}
                  onChange={handleOnChange}
                />
              </div>

              {loginError && (
                <p className="login-error" role="alert">
                  {loginError}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="auth-button"
              >
                Login in
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginBox;