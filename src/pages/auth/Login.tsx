import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import users from "../../data/users.json";

const Login = () => {
  const navigate = useNavigate();

  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // LOGIN STATE
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // SIGNUP STATE
  const [fullName, setFullName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };
  // LOGIN HANDLER
  const handleLogin = () => {
    // 🔍 Empty validation
    if (!email.trim()) {
      alert("Email is required");
      return;
    }

    if (!password.trim()) {
      alert("Password is required");
      return;
    }

    // 🔍 Email format validation
    if (!validateEmail(email)) {
      alert("Please enter a valid email address");
      return;
    }

    // 🔍 Password length validation
    if (password.length < 3) {
      alert("Password must be at least 3 characters");
      return;
    }

    // 🔍 Find user
    const user = users.find(
      (u) => u.email === email && u.password === password,
    );

    if (!user) {
      alert("Invalid email or password");
      return;
    }

    // ✅ Store user
    localStorage.setItem("user", JSON.stringify(user));

    // 🔀 Role-based navigation
    if (user.userType === "admin") {
      navigate("/");
    } else {
      navigate("/");
    }
  };
  // SIGNUP HANDLER
  const handleSignup = async () => {
    if (signupPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/auth/signup", {
        full_name: fullName,
        email: signupEmail,
        password: signupPassword,
      });

      alert("Signup successful. Please login.");
      setIsSignup(false);
    } catch (err: any) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="login bg-primary">
      <div className="wrapper wrapper-login">
        {/* ================= SIGN IN ================= */}
        {!isSignup && (
          <div className="container container-login animated fadeIn">
            <h3 className="text-center">Sign In</h3>

            <div className="login-form">
              <div className="form-sub">
                <div className="form-floating form-floating-custom mb-3">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <label>Email</label>
                </div>

                <div className="form-floating form-floating-custom mb-3 position-relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-control"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <label>Password</label>

                  <div
                    className="show-password"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ cursor: "pointer" }}
                  >
                    <i
                      className={`fa ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
                    />
                  </div>
                </div>
              </div>

              <div className="form-action mb-3">
                <button
                  className="btn btn-primary w-100 btn-login"
                  onClick={handleLogin}
                >
                  Sign In
                </button>
              </div>

              <div className="login-account text-center">
                <span className="msg">Don't have an account ? </span>
                <a className="link" onClick={() => setIsSignup(true)}>
                  Sign Up
                </a>
              </div>
            </div>
          </div>
        )}

        {/* ================= SIGN UP ================= */}
        {isSignup && (
          <div className="container container-signup animated fadeIn">
            <h3 className="text-center">Sign Up</h3>

            <div className="login-form">
              <div className="form-sub">
                <div className="form-floating form-floating-custom mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                  <label>Full Name</label>
                </div>

                <div className="form-floating form-floating-custom mb-3">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Email"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                  />
                  <label>Email</label>
                </div>

                <div className="form-floating form-floating-custom mb-3">
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Password"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                  />
                  <label>Password</label>
                </div>

                <div className="form-floating form-floating-custom mb-3">
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  <label>Confirm Password</label>
                </div>
              </div>

              <div className="form-action d-flex justify-content-between">
                <button
                  className="btn btn-danger btn-link btn-login"
                  onClick={() => setIsSignup(false)}
                >
                  Cancel
                </button>

                <button
                  className="btn btn-primary btn-login"
                  onClick={handleSignup}
                >
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
