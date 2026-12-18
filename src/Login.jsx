
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function Login() {

  var navigate = useNavigate();

  var [email, setEmail] = useState("");
  var [password, setPassword] = useState("");

  function loginUser(e) {
    e.preventDefault();

    axios.post("https://bigbazaar-backend.onrender.com/users/login", {
      email: email,
      password: password
    })
    .then(function (response) {
      localStorage.setItem("userEmail", email);
      localStorage.setItem("isLoggedIn", "true");

      alert(response.data);
      navigate("/");
    })
    .catch(function (err) {
      alert(err.response ? err.response.data : "Login Failed");
    });
  }

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #dbeafe, #ede9fe)",
        minHeight: "100vh",
      }}
    >
      <nav className="navbar navbar-dark bg-dark py-3">
        <div className="container justify-content-center">
          <Link to="/" className="navbar-brand fw-bold fs-2">
            Big<span className="text-warning">Bazaar</span>
          </Link>
        </div>
      </nav>

      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-9 col-md-6 col-lg-5">
            <div
              className="card border-0 p-4"
              style={{
                borderRadius: "15px",
                boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
              }}
            >
              <h2 className="fw-bold mb-2" style={{ color: "#172554" }}>
                Welcome Back
              </h2>

              <p className="text-secondary mb-4">
                Login to your BigBazaar account
              </p>

              <form onSubmit={loginUser}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={email}
                    onChange={function (e) {
                      setEmail(e.target.value);
                    }}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Password
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={password}
                    onChange={function (e) {
                      setPassword(e.target.value);
                    }}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn w-100 fw-bold py-2"
                  style={{
                    background: "linear-gradient(90deg, #4338ca, #7c3aed)",
                    color: "white",
                    border: "none",
                    borderRadius: "7px",
                  }}
                >
                  Login
                </button>
              </form>

              <hr />

              <p className="text-center mb-0">
                Don't have an account?{" "}
                <Link
                  to="/register"
                  className="fw-bold text-decoration-none"
                >
                  Create New Account
                </Link>
              </p>
            </div>

            <div className="text-center mt-4">
              <Link to="/" className="text-decoration-none text-dark">
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
