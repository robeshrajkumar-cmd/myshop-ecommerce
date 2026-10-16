
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <nav className="navbar navbar-dark bg-dark py-3">
        <div className="container-fluid">

          <Link to="/" className="navbar-brand fw-bold fs-3">
            My<span className="text-warning">Shop</span>
          </Link>

          <div className="d-flex align-items-center gap-3 flex-wrap">

            <Link to="/" className="text-white text-decoration-none">
              Home
            </Link>

            <Link to="/products" className="text-white text-decoration-none">
              Products
            </Link>

            <Link to="/about" className="text-white text-decoration-none">
              About
            </Link>

            <Link to="/contact" className="text-white text-decoration-none">
              Contact
            </Link>

            <Link to="/login" className="btn btn-outline-light">
              Login
            </Link>

            <Link to="/card" className="btn btn-warning">
              Cart
            </Link>

          </div>
        </div>
      </nav>
      <div className="bg-light py-5">
        <div className="container text-center">

          <h1 className="display-4 fw-bold">
            Welcome to MyShop
          </h1>

          <p className="lead mt-3">
            Find the best products at the best prices
          </p>

          <Link to="/products" className="btn btn-primary btn-lg mt-3">
            Shop Now
          </Link>

        </div>
      </div>
      <div className="container mt-5">

        <h2 className="text-center mb-4">
          Shop by Category
        </h2>

        <div className="row">

          <div className="col-md-4 mb-3">
            <div className="card text-center shadow-sm p-4 h-100">
              <h3>📱 Electronics</h3>
              <p>Mobiles, laptops and electronic products</p>

              <Link to="/products" className="btn btn-outline-primary">
                View Products
              </Link>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card text-center shadow-sm p-4 h-100">
              <h3>⌚ Accessories</h3>
              <p>Watches, headphones and accessories</p>

              <Link to="/products" className="btn btn-outline-primary">
                View Products
              </Link>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card text-center shadow-sm p-4 h-100">
              <h3>💻 Computers</h3>
              <p>Laptops, computers and other devices</p>

              <Link to="/products" className="btn btn-outline-primary">
                View Products
              </Link>
            </div>
          </div>

        </div>
      </div>
      <div className="container mt-5 mb-5">

        <div className="bg-primary text-white text-center p-5 rounded">

          <h2>Explore Our Products</h2>

          <p className="mt-3">
            Quality products at affordable prices
          </p>

          <Link to="/products" className="btn btn-light mt-2">
            View All Products
          </Link>

        </div>
      </div>

    </div>
  );
}

export default Home;
