import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import "./LoginBox.css";

function LoginBox() {
  const { handleSignin } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleOnChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { email, password } = formData;
    handleSignin(email, password);
  };

  return (
    <div className="hero-container">
      <div className="hero-content">
        
        <div className="auth-section">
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