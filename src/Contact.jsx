import { Link } from "react-router-dom";

function Contact() {
  return (
    <div
      style={{
        background: "linear-gradient(135deg, #dbeafe, #ede9fe, #fce7f3)",
        minHeight: "100vh"
      }}
    >
      <div className="container py-5">

        <div
          className="p-4 p-md-5 rounded-4 shadow mb-4 text-white"
          style={{
            background: "linear-gradient(135deg, #172554, #4338ca, #7c3aed)"
          }}
        >
          <h1 className="fw-bold">Contact Us</h1>

          <p className="mb-0 text-white-50">
            Have a question? We are happy to help you.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-lg-8">
            <div
              className="card border-0 rounded-4 h-100"
              style={{
                boxShadow: "0 8px 25px rgba(49, 46, 129, 0.12)"
              }}
            >
              <div className="card-body p-4 p-md-5">

                <h3 className="fw-bold mb-2" style={{ color: "#312e81" }}>
                  Send Us a Message
                </h3>

                <p className="text-secondary mb-4">
                  Fill in your details and tell us how we can help.
                </p>

                <form>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter your full name"
                      required
                      style={{ borderRadius: "10px", padding: "12px" }}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      required
                      style={{ borderRadius: "10px", padding: "12px" }}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="Enter your phone number"
                      style={{ borderRadius: "10px", padding: "12px" }}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Subject *
                    </label>
                    <select
                      className="form-select"
                      required
                      style={{ borderRadius: "10px", padding: "12px" }}
                    >
                      <option value="">Choose your subject</option>
                      <option>Order Enquiry</option>
                      <option>Product Information</option>
                      <option>Return and Refund</option>
                      <option>Payment Issue</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      Your Message *
                    </label>
                    <textarea
                      className="form-control"
                      rows="5"
                      placeholder="Write your message here..."
                      required
                      style={{ borderRadius: "10px", padding: "12px" }}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn fw-bold px-4 py-2"
                    style={{
                      background: "#fbbf24",
                      color: "#172554",
                      borderRadius: "10px",
                      border: "none"
                    }}
                  >
                    Send Message →
                  </button>

                </form>

              </div>
            </div>
          </div>
          <div className="col-lg-4">
            <div
              className="card border-0 rounded-4 h-100"
              style={{
                boxShadow: "0 8px 25px rgba(49, 46, 129, 0.12)"
              }}
            >
              <div className="card-body p-4">

                <h3
                  className="fw-bold mb-4"
                  style={{ color: "#312e81" }}
                >
                  Contact Information
                </h3>

                <div className="mb-4">
                  <h5 className="fw-bold">📍 Our Address</h5>
                  <p className="text-secondary">
                    MyShop Customer Support
                    <br />
                    Madurai, Tamil Nadu, India
                  </p>
                </div>

                <hr />

                <div className="mb-4">
                  <h5 className="fw-bold">📞 Phone Support</h5>
                  <p className="text-secondary">
                    Contact our support team for help with your order.
                  </p>
                </div>

                <hr />

                <div className="mb-4">
                  <h5 className="fw-bold">✉ Email Support</h5>
                  <p className="text-secondary">
                    Send your questions through our contact form.
                  </p>
                </div>

                <hr />

                <h5 className="fw-bold" style={{ color: "#4338ca" }}>
                  Why Choose MyShop?
                </h5>

                <ul className="list-group list-group-flush">
                  <li className="list-group-item bg-transparent">
                    ✓ Quality Products
                  </li>
                  <li className="list-group-item bg-transparent">
                    ✓ Affordable Prices
                  </li>
                  <li className="list-group-item bg-transparent">
                    ✓ Customer Support
                  </li>
                  <li className="list-group-item bg-transparent">
                    ✓ Easy Shopping
                  </li>
                </ul>

              </div>
            </div>
          </div>

        </div>
      </div>
      <footer
        className="text-white py-4"
        style={{
          background: "linear-gradient(135deg, #172554, #312e81, #4338ca)"
        }}
      >
        <div className="container">

          <div className="row g-4">

            <div className="col-md-4">
              <h3 className="fw-bold">
                My<span style={{ color: "#fbbf24" }}>Shop</span>
              </h3>
              <p className="text-white-50">
                Your one-stop online shopping store.
              </p>
            </div>

            <div className="col-md-4">
              <h5 className="fw-bold">Quick Links</h5>

              <p>
                <Link
                  to="/"
                  className="text-white text-decoration-none"
                >
                  Home
                </Link>
              </p>

              <p>
                <Link
                  to="/products"
                  className="text-white text-decoration-none"
                >
                  Products
                </Link>
              </p>

              <p>
                <Link
                  to="/about"
                  className="text-white text-decoration-none"
                >
                  About
                </Link>
              </p>
            </div>

            <div className="col-md-4">
              <h5 className="fw-bold">Customer Service</h5>
              <p className="text-white-50">Help Center</p>
              <p className="text-white-50">Shipping & Returns</p>
              <p className="text-white-50">Order Support</p>
            </div>

          </div>

          <hr style={{ borderColor: "rgba(255,255,255,0.3)" }} />

          <p className="text-center mb-0 text-white-50">
            © 2026 MyShop. All rights reserved.
          </p>

        </div>
      </footer>

    </div>
  );
}

export default Contact;
