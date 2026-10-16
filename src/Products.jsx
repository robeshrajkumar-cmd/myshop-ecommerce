import { useNavigate } from "react-router-dom";
import Laptop from "./assets/laptop.png";
import Watch from "./assets/watch.avif";
import Mobile from "./assets/mobile.avif";
import Headphones from "./assets/headphones.png";
import Keyboard from "./assets/keyboard.jpg";
import Mouse from "./assets/mouse.jpg";
import Speaker from "./assets/speaker.jpg";
import Tablet from "./assets/tablet.webp";
import Camera from "./assets/camera.jpg";

import "./Products.css";

function Products() {
  const navigate = useNavigate();

  return (
    <div className="container product-container">
      <h2 className="text-center mb-4">Our Products</h2>

      <div className="row">

        <div className="col-md-4 mb-4">
          <div className="card product-card">
            <img src={Laptop} className="product-img" alt="Laptop" />
            <div className="card-body">
              <h6>Laptop</h6>
              <p>Powerful laptop for work and study.</p>
              <h6>₹50,000</h6>
              <button className="btn btn-primary btn-sm w-100 mb-2">
                Add to Cart
              </button>
              <button
                className="btn btn-outline-success btn-sm w-100"
                onClick={() => navigate("/products/1")}
              >
                View Details
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card product-card">
            <img src={Watch} className="product-img" alt="Smart Watch" />
            <div className="card-body">
              <h6>Smart Watch</h6>
              <p>Stylish watch with smart features.</p>
              <h6>₹3,000</h6>
              <button className="btn btn-primary btn-sm w-100 mb-2">
                Add to Cart
              </button>
              <button
                className="btn btn-outline-success btn-sm w-100"
                onClick={() => navigate("/products/2")}
              >
                View Details
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card product-card">
            <img src={Mobile} className="product-img" alt="Mobile Phone" />
            <div className="card-body">
              <h6>Mobile Phone</h6>
              <p>Latest smartphone for everyone.</p>
              <h6>₹25,000</h6>
              <button className="btn btn-primary btn-sm w-100 mb-2">
                Add to Cart
              </button>
              <button
                className="btn btn-outline-success btn-sm w-100"
                onClick={() => navigate("/products/3")}
              >
                View Details
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card product-card">
            <img src={Headphones} className="product-img" alt="Headphones" />
            <div className="card-body">
              <h6>Headphones</h6>
              <p>Enjoy clear music and sound.</p>
              <h6>₹1,500</h6>
              <button className="btn btn-primary btn-sm w-100 mb-2">
                Add to Cart
              </button>
              <button
                className="btn btn-outline-success btn-sm w-100"
                onClick={() => navigate("/products/4")}
              >
                View Details
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card product-card">
            <img src={Keyboard} className="product-img" alt="Keyboard" />
            <div className="card-body">
              <h6>Keyboard</h6>
              <p>Comfortable typing experience.</p>
              <h6>₹800</h6>
              <button className="btn btn-primary btn-sm w-100 mb-2">
                Add to Cart
              </button>
              <button
                className="btn btn-outline-success btn-sm w-100"
                onClick={() => navigate("/products/5")}
              >
                View Details
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card product-card">
            <img src={Mouse} className="product-img" alt="Wireless Mouse" />
            <div className="card-body">
              <h6>Wireless Mouse</h6>
              <p>Easy and smooth navigation.</p>
              <h6>₹500</h6>
              <button className="btn btn-primary btn-sm w-100 mb-2">
                Add to Cart
              </button>
              <button
                className="btn btn-outline-success btn-sm w-100"
                onClick={() => navigate("/products/6")}
              >
                View Details
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card product-card">
            <img src={Speaker} className="product-img" alt="Speaker" />
            <div className="card-body">
              <h6>Bluetooth Speaker</h6>
              <p>Portable speaker with rich sound.</p>
              <h6>₹2,000</h6>
              <button className="btn btn-primary btn-sm w-100 mb-2">
                Add to Cart
              </button>
              <button
                className="btn btn-outline-success btn-sm w-100"
                onClick={() => navigate("/products/7")}
              >
                View Details
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card product-card">
            <img src={Tablet} className="product-img" alt="Tablet" />
            <div className="card-body">
              <h6>Tablet</h6>
              <p>Perfect for study and entertainment.</p>
              <h6>₹18,000</h6>
              <button className="btn btn-primary btn-sm w-100 mb-2">
                Add to Cart
              </button>
              <button
                className="btn btn-outline-success btn-sm w-100"
                onClick={() => navigate("/products/8")}
              >
                View Details
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-4">
          <div className="card product-card">
            <img src={Camera} className="product-img" alt="Camera" />
            <div className="card-body">
              <h6>Camera</h6>
              <p>Capture your favourite moments.</p>
              <h6>₹30,000</h6>
              <button className="btn btn-primary btn-sm w-100 mb-2">
                Add to Cart
              </button>
              <button
                className="btn btn-outline-success btn-sm w-100"
                onClick={() => navigate("/products/9")}
              >
                View Details
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Products;


