
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function Register() {

  var navigate = useNavigate();

  var [name, setName] = useState("");
  var [email, setEmail] = useState("");
  var [mobile, setMobile] = useState("");
  var [password, setPassword] = useState("");
  var [confirmPassword, setConfirmPassword] = useState("");

  function registerUser(e) {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Password and Confirm Password do not match");
      return;
    }

    axios.post("https://bigbazaar-backend.onrender.com/users/register", {
      name: name,
      email: email,
      mobile: mobile,
      password: password
    })
    .then(function (response) {
      alert(response.data);
      navigate("/login");
    })
    .catch(function (err) {
      alert(err.response ? err.response.data : "Registration Failed");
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
                Create Account
              </h2>

              <p className="text-secondary mb-4">
                Join BigBazaar and start shopping!
              </p>

              <form onSubmit={registerUser}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Your Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={function (e) {
                      setName(e.target.value);
                    }}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Email Address</label>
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

                <div className="mb-3">
                  <label className="form-label fw-semibold">Mobile Number</label>
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="Enter 10 digit mobile number"
                    pattern="[0-9]{10}"
                    maxLength="10"
                    value={mobile}
                    onChange={function (e) {
                      setMobile(e.target.value);
                    }}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Create a password"
                    minLength="6"
                    value={password}
                    onChange={function (e) {
                      setPassword(e.target.value);
                    }}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-semibold">Confirm Password</label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Re-enter your password"
                    minLength="6"
                    value={confirmPassword}
                    onChange={function (e) {
                      setConfirmPassword(e.target.value);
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
                  Create Account
                </button>
              </form>

              <hr />

              <p className="text-center mb-0">
                Already have an account?{" "}
                <Link to="/login" className="fw-bold text-decoration-none">
                  Sign in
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

export default Register;

