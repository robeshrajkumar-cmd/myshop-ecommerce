
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="bg-light min-vh-100">

      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark py-3">
        <div className="container justify-content-center">

          <Link to="/" className="navbar-brand fw-bold fs-2">
            My<span className="text-warning">Shop</span>
          </Link>

        </div>
      </nav>

      {/* Login Form */}
      <div className="container py-5">

        <div className="row justify-content-center">
          <div className="col-12 col-sm-9 col-md-6 col-lg-4">

            <div className="card shadow-sm border p-4">

              <h2 className="fw-bold mb-4">
                Sign in
              </h2>

              <form>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Email or mobile phone number
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter email or mobile number"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Password
                  </label>

                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter your password"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-warning w-100 fw-semibold"
                >
                  Login
                </button>

              </form>

              <p className="small text-secondary mt-3">
                By continuing, you agree to MyShop's Terms and Conditions.
              </p>

              <hr />

              <p className="mb-1 fw-semibold">
                New to MyShop?
              </p>

              <Link
                to="/register"
                className="btn btn-outline-secondary w-100 mt-2"
              >
                Create your MyShop account
              </Link>

            </div>

            <div className="text-center mt-4">
              <Link to="/" className="text-decoration-none">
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
