import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        background: "linear-gradient(135deg, #dbeafe, #ede9fe, #fce7f3)",
        minHeight: "100vh",
      }}
    >
      <nav
        className="navbar navbar-dark py-3"
        style={{
          background: "linear-gradient(90deg, #172554, #4338ca, #7c3aed)",
          boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
        }}
      >
        <div className="container-fluid px-4">
          <Link
            to="/"
            className="navbar-brand fw-bold fs-3"
            style={{ color: "white" }}
          >
            My<span style={{ color: "#fbbf24" }}>Shop</span>
          </Link>

          <div className="d-flex align-items-center gap-3 flex-wrap">
            <Link
              to="/"
              className="text-white text-decoration-none fw-semibold"
            >
              Home
            </Link>

            <Link
              to="/products"
              className="text-white text-decoration-none fw-semibold"
            >
              Products
            </Link>

            <Link
              to="/about"
              className="text-white text-decoration-none fw-semibold"
            >
              About
            </Link>

            <Link
              to="/contact"
              className="text-white text-decoration-none fw-semibold"
            >
              Contact
            </Link>

            <Link
              to="/login"
              className="btn btn-outline-light"
              style={{ borderRadius: "7px" }}
            >
              Login
            </Link>

            <Link
              to="/card"
              className="btn fw-bold"
              style={{
                backgroundColor: "#fbbf24",
                color: "#172554",
                borderRadius: "7px",
              }}
            >
              Cart
            </Link>
          </div>
        </div>
      </nav>
      <div
        style={{
          background: "linear-gradient(135deg, #172554, #4338ca, #7c3aed)",
          color: "white",
          padding: "80px 20px",
          textAlign: "center",
        }}
      >
        <div className="container">
          <h1
            style={{
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: "bold",
              marginBottom: "20px",
            }}
          >
            Welcome to MyShop
          </h1>

          <p
            style={{
              fontSize: "19px",
              color: "#e0e7ff",
              marginBottom: "25px",
            }}
          >
            Find the best products at the best prices
          </p>

          <Link
            to="/products"
            className="btn btn-lg fw-bold"
            style={{
              backgroundColor: "#fbbf24",
              color: "#172554",
              border: "none",
              borderRadius: "8px",
              padding: "12px 30px",
            }}
          >
            Shop Now
          </Link>
        </div>
      </div>
      <div className="container py-5">
        <h2
          className="text-center mb-4"
          style={{
            color: "#172554",
            fontWeight: "bold",
          }}
        >
          Shop by Category
        </h2>

        <div className="row">
          {/* Electronics */}
          <div className="col-12 col-md-4 mb-4">
            <div
              className="text-center h-100"
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "15px",
                padding: "30px 20px",
                boxShadow: "0 6px 20px rgba(49,46,129,0.12)",
                border: "1px solid #e0e7ff",
              }}
            >
              <h3 style={{ color: "#4338ca", fontWeight: "bold" }}>
                📱 Electronics
              </h3>

              <p style={{ color: "#64748b", margin: "20px 0" }}>
                Mobiles, laptops and electronic products
              </p>

              <Link
                to="/products"
                className="btn fw-semibold"
                style={{
                  backgroundColor: "#4338ca",
                  color: "white",
                  borderRadius: "7px",
                  padding: "10px 20px",
                }}
              >
                View Products
              </Link>
            </div>
          </div>
          <div className="col-12 col-md-4 mb-4">
            <div
              className="text-center h-100"
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "15px",
                padding: "30px 20px",
                boxShadow: "0 6px 20px rgba(49,46,129,0.12)",
                border: "1px solid #e0e7ff",
              }}
            >
              <h3 style={{ color: "#4338ca", fontWeight: "bold" }}>
                ⌚ Accessories
              </h3>

              <p style={{ color: "#64748b", margin: "20px 0" }}>
                Watches, headphones and accessories
              </p>

              <Link
                to="/products"
                className="btn fw-semibold"
                style={{
                  backgroundColor: "#4338ca",
                  color: "white",
                  borderRadius: "7px",
                  padding: "10px 20px",
                }}
              >
                View Products
              </Link>
            </div>
          </div>
          <div className="col-12 col-md-4 mb-4">
            <div
              className="text-center h-100"
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "15px",
                padding: "30px 20px",
                boxShadow: "0 6px 20px rgba(49,46,129,0.12)",
                border: "1px solid #e0e7ff",
              }}
            >
              <h3 style={{ color: "#4338ca", fontWeight: "bold" }}>
                💻 Computers
              </h3>

              <p style={{ color: "#64748b", margin: "20px 0" }}>
                Laptops, computers and other devices
              </p>

              <Link
                to="/products"
                className="btn fw-semibold"
                style={{
                  backgroundColor: "#4338ca",
                  color: "white",
                  borderRadius: "7px",
                  padding: "10px 20px",
                }}
              >
                View Products
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container pb-5">
        <div
          className="text-center"
          style={{
            background: "linear-gradient(135deg, #172554, #4338ca)",
            color: "white",
            padding: "50px 20px",
            borderRadius: "16px",
            boxShadow: "0 8px 25px rgba(49,46,129,0.2)",
          }}
        >
          <h2 style={{ fontWeight: "bold" }}>
            Explore Our Products
          </h2>

          <p style={{ color: "#e0e7ff", marginTop: "15px" }}>
            Quality products at affordable prices
          </p>

          <Link
            to="/products"
            className="btn mt-2 fw-bold"
            style={{
              backgroundColor: "#fbbf24",
              color: "#172554",
              border: "none",
              borderRadius: "8px",
              padding: "11px 25px",
            }}
          >
            View All Products
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          backgroundColor: "#172554",
          color: "white",
          padding: "20px",
          textAlign: "center",
        }}
      >
        <p style={{ margin: "0", fontSize: "14px" }}>
          © 2026 MyShop | All Rights Reserved
        </p>
      </div>
    </div>
  );
}

export default Home;

