import { Link } from "react-router-dom";

function Login() {
  return (
    <div
      style={{
        backgroundColor: "#f1f5f9",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <nav
        className="navbar navbar-dark bg-dark py-3"
        style={{ boxShadow: "0 2px 8px #ccc" }}
      >
        <div className="container justify-content-center">
          <Link
            to="/"
            className="navbar-brand fw-bold fs-2"
            style={{ textDecoration: "none" }}
          >
            My<span className="text-warning">Shop</span>
          </Link>
        </div>
      </nav>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-9 col-md-6 col-lg-5">

            <div
              className="card border-0 p-4 p-md-5"
              style={{
                borderRadius: "12px",
                backgroundColor: "#ffffff",
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              }}
            >
              <h2
                className="fw-bold mb-2"
                style={{ color: "#1e293b" }}
              >
                Welcome Back!
              </h2>

              <p className="text-secondary mb-4">
                Login to your MyShop account
              </p>

              <form>
                <div className="mb-3">
                  <label
                    className="form-label fw-semibold"
                    style={{ color: "#334155" }}
                  >
                    Email or Mobile Number
                  </label>

                  <input
                    type="text"
                    className="form-control py-2"
                    placeholder="Enter your email or mobile number"
                    required
                    style={{
                      borderRadius: "7px",
                      border: "1px solid #cbd5e1",
                    }}
                  />
                </div>

                <div className="mb-4">
                  <label
                    className="form-label fw-semibold"
                    style={{ color: "#334155" }}
                  >
                    Password
                  </label>

                  <input
                    type="password"
                    className="form-control py-2"
                    placeholder="Enter your password"
                    required
                    style={{
                      borderRadius: "7px",
                      border: "1px solid #cbd5e1",
                    }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-warning w-100 py-2 fw-bold"
                  style={{
                    borderRadius: "7px",
                    border: "none",
                  }}
                >
                  Login
                </button>
              </form>

              <p
                className="text-secondary mt-3 mb-3"
                style={{ fontSize: "13px", lineHeight: "1.6" }}
              >
                By continuing, you agree to MyShop's Terms
                and Conditions.
              </p>

              <hr style={{ borderColor: "#e2e8f0" }} />

              <div className="text-center">
                <p className="fw-semibold mb-2">
                  New to MyShop?
                </p>

                <Link
                  to="/register"
                  className="btn btn-outline-dark w-100 py-2"
                  style={{ borderRadius: "7px" }}
                >
                  Create New Account
                </Link>
              </div>
            </div>

            <div className="text-center mt-4">
              <Link
                to="/"
                className="text-decoration-none fw-semibold"
                style={{ color: "#334155" }}
              >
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
