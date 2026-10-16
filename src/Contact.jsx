
import { Link } from "react-router-dom";

function Contact() {
  return (
    <div className="bg-light">

      {/* Contact Heading */}
      <div className="container py-5">

        <h1 className="fw-bold">Contact Us</h1>

        <p className="text-secondary mb-4">
          Have a question? We are happy to help you.
        </p>

        <div className="row g-4">

          {/* Contact Form */}
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4 p-md-5">

                <h3 className="fw-bold mb-2">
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
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Subject *
                    </label>
                    <select className="form-select" required>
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
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-warning fw-bold px-4 py-2"
                  >
                    Send Message →
                  </button>

                </form>

              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4">

                <h3 className="fw-bold mb-4">
                  Contact Information
                </h3>

                <div className="mb-4">
                  <h5>📍 Our Address</h5>
                  <p className="text-secondary">
                    MyShop Customer Support
                    <br />
                    Madurai, Tamil Nadu, India
                  </p>
                </div>

                <hr />

                <div className="mb-4">
                  <h5>📞 Phone Support</h5>
                  <p className="text-secondary">
                    Contact our support team for help with your order.
                  </p>
                </div>

                <hr />

                <div className="mb-4">
                  <h5>✉ Email Support</h5>
                  <p className="text-secondary">
                    Send your questions through our contact form.
                  </p>
                </div>

                <hr />

                <h5 className="fw-bold">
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

      {/* Footer */}
      <footer className="bg-dark text-white py-4">
        <div className="container">

          <div className="row g-4">

            <div className="col-md-4">
              <h3 className="fw-bold">
                My<span className="text-warning">Shop</span>
              </h3>
              <p>Your one-stop online shopping store.</p>
            </div>

            <div className="col-md-4">
              <h5>Quick Links</h5>
              <p>
                <Link to="/" className="text-white text-decoration-none">
                  Home
                </Link>
              </p>
              <p>
                <Link to="/products" className="text-white text-decoration-none">
                  Products
                </Link>
              </p>
              <p>
                <Link to="/about" className="text-white text-decoration-none">
                  About
                </Link>
              </p>
            </div>

            <div className="col-md-4">
              <h5>Customer Service</h5>
              <p>Help Center</p>
              <p>Shipping & Returns</p>
              <p>Order Support</p>
            </div>

          </div>

          <hr />

          <p className="text-center mb-0">
            © 2026 MyShop. All rights reserved.
          </p>

        </div>
      </footer>

    </div>
  );
}

export default Contact;
