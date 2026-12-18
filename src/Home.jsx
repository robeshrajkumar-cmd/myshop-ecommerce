
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

import Laptop from "./assets/Laptop.png";
import Watch from "./assets/Watch.avif";
import Mobile from "./assets/Mobile.avif";
import Headphones from "./assets/Headphones.png";
import Keyboard from "./assets/Keyboard.jpg";
import Mouse from "./assets/Mouse.jpg";
import Speaker from "./assets/Speaker.jpg";
import Tablet from "./assets/Tablet.webp";
import Camera from "./assets/Camera.jpg";

// Fashion Images
import Shirt from "./assets/shirt.jpg";
import Jeans from "./assets/jeans.jpg";
import Shoes from "./assets/shoes.jpg";
import Handbag from "./assets/handbag.jpg";
import FashionWatch from "./assets/fashionwatch.jpg";
import Sunglasses from "./assets/sunglasses.jpg";

// Grocery Images
import Rice from "./assets/rice.jpg";
import Oil from "./assets/oil.jpg";
import Sugar from "./assets/sugar.jpg";
import Flour from "./assets/flour.jpg";
import Fruits from "./assets/fruits.jpg";
import Vegetables from "./assets/vegetables.jpg";

// Furniture Images
import Sofa from "./assets/sofa.jpg";
import Chair from "./assets/chair.jpg";
import Table from "./assets/table.jpg";
import Bed from "./assets/bed.jpg";
import Wardrobe from "./assets/wardrobe.jpg";
import Bookshelf from "./assets/bookshelf.jpg";

function Home() {

  var navigate = useNavigate();

  var [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const imageMap = {

    "laptop.png": Laptop,
    "watch.avif": Watch,
    "mobile.avif": Mobile,
    "headphones.png": Headphones,
    "keyboard.jpg": Keyboard,
    "mouse.jpg": Mouse,
    "speaker.jpg": Speaker,
    "tablet.webp": Tablet,
    "camera.jpg": Camera,

    "shirt.jpg": Shirt,
    "jeans.jpg": Jeans,
    "shoes.jpg": Shoes,
    "handbag.jpg": Handbag,
    "fashionwatch.jpg": FashionWatch,
    "sunglasses.jpg": Sunglasses,

    "rice.jpg": Rice,
    "oil.jpg": Oil,
    "sugar.jpg": Sugar,
    "flour.jpg": Flour,
    "fruits.jpg": Fruits,
    "vegetables.jpg": Vegetables,

    "sofa.jpg": Sofa,
    "chair.jpg": Chair,
    "table.jpg": Table,
    "bed.jpg": Bed,
    "wardrobe.jpg": Wardrobe,
    "bookshelf.jpg": Bookshelf

  };

  function logoutUser() {

    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");

    setIsLoggedIn(false);

    alert("Logout Successful");

    navigate("/");

  }

  // Get Products from Backend
  useEffect(function () {

    axios.get("https://bigbazaar-backend.onrender.com/products/get")

      .then(function (response) {
        setProducts(response.data);
        setLoading(false);
      })

      .catch(function (error) {
        alert("Products Loading Failed");
        setLoading(false);
      });

  }, []);

  return (

    <div style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>

      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark py-3">

        <div className="container">

          <Link to="/" className="navbar-brand fw-bold fs-3">
            🛒 BigBazaar
          </Link>

          <div className="d-flex flex-wrap align-items-center gap-3">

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

            {isLoggedIn ? (

              <button
                className="btn btn-danger"
                onClick={logoutUser}
              >
                Logout
              </button>

            ) : (

              <>
                <Link to="/login" className="btn btn-outline-light">
                  Login
                </Link>

                <Link to="/register" className="btn btn-warning fw-bold">
                  Register
                </Link>
              </>

            )}

          </div>

        </div>

      </nav>

      {/* Banner */}
      <div
        className="text-center text-white py-5"
        style={{
          background: "linear-gradient(135deg, #0d6efd, #6610f2)",
        }}
      >

        <div className="container">

          <h1 className="display-4 fw-bold">
            Welcome to BigBazaar
          </h1>

          <p className="fs-5">
            Find Your Favourite Products at Best Prices
          </p>

          <Link to="/products" className="btn btn-warning btn-lg fw-bold mt-3">
            Shop Now
          </Link>

        </div>

      </div>

      {/* Products */}
      <div className="container py-5">

        <h2 className="text-center fw-bold mb-4">
          Featured Products
        </h2>

        {loading && (
          <h4 className="text-center">Loading Products...</h4>
        )}

        {!loading && (

          <div className="row g-4">

            {products.map(function (product) {

              return (

                <div className="col-md-4 col-sm-6" key={product._id}>

                  <div className="card h-100 shadow-sm">

                    <img
                      src={imageMap[product.image] || product.image}
                      className="card-img-top p-3"
                      alt={product.name}
                      style={{
                        height: "220px",
                        objectFit: "contain"
                      }}
                    />

                    <div className="card-body text-center">

                      <h5 className="card-title fw-bold">
                        {product.name}
                      </h5>

                      <p className="text-primary fw-bold fs-5">
                        ₹{Number(product.price).toLocaleString("en-IN")}
                      </p>

                      <Link to="/products" className="btn btn-primary">
                        View Product
                      </Link>

                    </div>

                  </div>

                </div>

              );

            })}

          </div>

        )}

      </div>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3">

        <p className="mb-0">
          © 2026 BigBazaar. All Rights Reserved.
        </p>

      </footer>

    </div>

  );

}

export default Home;

