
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

function Products() {
  const navigate = useNavigate();

  const products = [
    { id: 1, name: "Laptop", image: Laptop, description: "Powerful laptop for work and study.", price: "₹50,000" },
    { id: 2, name: "Smart Watch", image: Watch, description: "Stylish watch with smart features.", price: "₹3,000" },
    { id: 3, name: "Mobile Phone", image: Mobile, description: "Latest smartphone for everyone.", price: "₹25,000" },
    { id: 4, name: "Headphones", image: Headphones, description: "Enjoy clear music and sound.", price: "₹1,500" },
    { id: 5, name: "Keyboard", image: Keyboard, description: "Comfortable typing experience.", price: "₹800" },
    { id: 6, name: "Wireless Mouse", image: Mouse, description: "Easy and smooth navigation.", price: "₹500" },
    { id: 7, name: "Bluetooth Speaker", image: Speaker, description: "Portable speaker with rich sound.", price: "₹2,000" },
    { id: 8, name: "Tablet", image: Tablet, description: "Perfect for study and entertainment.", price: "₹18,000" },
    { id: 9, name: "Camera", image: Camera, description: "Capture your favourite moments.", price: "₹30,000" },
  ];

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #dbeafe, #ede9fe, #fce7f3)",
        minHeight: "100vh",
        padding: "35px 0",
      }}
    >
      <div className="container">

        {/* Welcome Banner */}
        <div
          style={{
            background: "linear-gradient(135deg, #172554, #4338ca, #7c3aed)",
            color: "white",
            padding: "35px 20px",
            borderRadius: "16px",
            textAlign: "center",
            marginBottom: "35px",
            boxShadow: "0 8px 25px rgba(49,46,129,0.25)",
          }}
        >
          <h2 style={{ fontWeight: "bold", fontSize: "32px" }}>
            Welcome to MyShop
          </h2>

          <p style={{ fontSize: "16px", marginBottom: "0" }}>
            Find the best products at the best prices
          </p>
        </div>

        {/* Heading */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            marginBottom: "25px",
          }}
        >
          <h3 style={{ color: "#172554", fontWeight: "bold" }}>
            Our Products
          </h3>

          <span
            style={{
              backgroundColor: "#ffffff",
              color: "#6d28d9",
              padding: "8px 16px",
              borderRadius: "25px",
              fontWeight: "bold",
              boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
            }}
          >
            9 Products Available
          </span>
        </div>

        {/* Products */}
        <div className="row">
          {products.map((product) => (
            <div
              className="col-12 col-sm-6 col-lg-4 mb-4"
              key={product.id}
            >
              <div
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: "15px",
                  padding: "18px",
                  height: "100%",
                  border: "1px solid #e0e7ff",
                  boxShadow: "0 6px 20px rgba(49,46,129,0.12)",
                }}
              >
                {/* Image */}
                <div
                  style={{
                    height: "210px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#f8fafc",
                    borderRadius: "10px",
                    marginBottom: "18px",
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{
                      width: "100%",
                      height: "190px",
                      objectFit: "contain",
                    }}
                  />
                </div>

                {/* Details */}
                <h5
                  style={{
                    fontWeight: "bold",
                    color: "#1e293b",
                    fontSize: "19px",
                  }}
                >
                  {product.name}
                </h5>

                <p
                  style={{
                    color: "#64748b",
                    fontSize: "14px",
                    minHeight: "42px",
                  }}
                >
                  {product.description}
                </p>

                <h5
                  style={{
                    color: "#15803d",
                    fontWeight: "bold",
                    marginBottom: "18px",
                  }}
                >
                  {product.price}
                </h5>

                {/* Add to Cart */}
                <button
                  className="btn w-100 mb-2"
                  style={{
                    background: "linear-gradient(90deg, #f59e0b, #fbbf24)",
                    color: "#172554",
                    border: "none",
                    borderRadius: "7px",
                    padding: "10px",
                    fontWeight: "bold",
                  }}
                  onClick={() => navigate(`/products/${product.id}`)}
                >
                  Add to Cart
                </button>

                {/* View Details */}
                <button
                  className="btn w-100"
                  style={{
                    background: "linear-gradient(90deg, #4338ca, #7c3aed)",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "7px",
                    padding: "10px",
                    fontWeight: "bold",
                  }}
                  onClick={() => navigate(`/products/${product.id}`)}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            background: "linear-gradient(90deg, #172554, #4338ca)",
            color: "white",
            textAlign: "center",
            padding: "20px",
            borderRadius: "12px",
            marginTop: "10px",
          }}
        >
          <p style={{ margin: "0", fontSize: "14px" }}>
            © 2026 MyShop | All Rights Reserved
          </p>
        </div>

      </div>
    </div>
  );
}

export default Products;

