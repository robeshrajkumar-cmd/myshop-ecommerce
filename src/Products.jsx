
import { useNavigate } from "react-router-dom";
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

function Products() {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Search States
  const [searchName, setSearchName] = useState("");
  const [searchedProducts, setSearchedProducts] = useState(null);
  const [searchLoading, setSearchLoading] = useState(false);

  // MongoDB image filename - React image mapping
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

  // Get Categories from Backend
  useEffect(function () {

    axios.get("https://bigbazaar-backend.onrender.com/categories/get")

      .then(function (response) {
        setCategories(response.data);
      })

      .catch(function (error) {
        console.log(error);
      });

  }, []);

  // SEARCH PRODUCTS FROM BACKEND
  function searchProducts(e) {

    e.preventDefault();

    if (searchName.trim() === "") {
      setSearchedProducts(null);
      return;
    }

    setSearchLoading(true);

    axios.get("https://bigbazaar-backend.onrender.com/products/search", {

      params: {
        name: searchName
      }

    })

      .then(function (response) {
        setSearchedProducts(response.data);
        setSearchLoading(false);
      })

      .catch(function (error) {
        alert("Product Search Failed");
        setSearchLoading(false);
      });

  }

  // CLEAR SEARCH
  function clearSearch() {

    setSearchName("");
    setSearchedProducts(null);
    setSelectedCategory("All");

  }

  // ADD PRODUCT TO USER'S CART
  function addToCart(product) {

    var userEmail = localStorage.getItem("userEmail");

    if (!userEmail) {
      alert("Please Login First");
      navigate("/login");
      return;
    }

    var cartProduct = {
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
      userEmail: userEmail
    };

    axios.post("https://bigbazaar-backend.onrender.com/cart/add", cartProduct)

      .then(function (response) {
        navigate("/card");
      })

      .catch(function (error) {
        alert("Add to Cart Failed");
      });

  }

  // Products to Display
  var displayProducts = searchedProducts === null
    ? products
    : searchedProducts;

  // Filter Products Based on Category
  const filteredProducts = displayProducts.filter(function (product) {

    if (selectedCategory === "All") {
      return true;
    }

    return product.category === selectedCategory;

  });

  return (

    <div
      style={{
        background: "linear-gradient(135deg, #dbeafe, #ede9fe, #fce7f3)",
        minHeight: "100vh",
        padding: "35px 0",
        width: "100%",
        margin: "0",
      }}
    >

      <style>
        {`
          @keyframes blinkEffect {
            0%, 100% {
              opacity: 1;
            }

            50% {
              opacity: 0.5;
            }
          }

          .product-button:hover {
            animation: blinkEffect 0.6s infinite;
            transform: scale(1.03);
            cursor: pointer;
          }
        `}
      </style>

      <div className="container-fluid">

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
            Welcome to BigBazaar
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
            {filteredProducts.length} Products Available
          </span>

        </div>

        {/* Search Products */}
        <form
          onSubmit={searchProducts}
          className="d-flex flex-wrap gap-2 mb-4"
        >

          <input
            type="text"
            className="form-control"
            placeholder="Search products..."
            value={searchName}
            onChange={function (e) {
              setSearchName(e.target.value);
            }}
            style={{
              maxWidth: "400px",
              borderRadius: "8px",
              padding: "12px",
            }}
          />

          <button
            type="submit"
            className="btn btn-primary"
            disabled={searchLoading}
          >
            {searchLoading ? "Searching..." : "Search"}
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={clearSearch}
          >
            Clear
          </button>

        </form>

        {/* Category Buttons */}
        <div className="d-flex flex-wrap gap-3 mb-4">

          <button
            className="btn btn-primary"
            onClick={function () {
              setSelectedCategory("All");
            }}
          >
            All
          </button>

          {categories.map(function (category) {

            return (

              <button
                key={category._id}
                className="btn btn-outline-primary"
                onClick={function () {
                  setSelectedCategory(category.name);
                }}
              >
                {category.name}
              </button>

            );

          })}

        </div>

        {/* Loading */}
        {loading && (
          <h4 className="text-center">Loading Products...</h4>
        )}

        {searchLoading && (
          <h4 className="text-center">Searching Products...</h4>
        )}

        {/* Products */}
        {!loading && !searchLoading && (

          <div className="row">

            {filteredProducts.map(function (product) {

              return (

                <div
                  className="col-12 col-sm-6 col-lg-4 mb-4"
                  key={product._id}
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
                        src={imageMap[product.image] || product.image}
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
                      ₹{Number(product.price).toLocaleString("en-IN")}
                    </h5>

                    {/* Add to Cart */}
                    <button
                      className="btn w-100 mb-2 product-button"
                      style={{
                        background: "linear-gradient(90deg, #f59e0b, #fbbf24)",
                        color: "#172554",
                        border: "none",
                        borderRadius: "7px",
                        padding: "10px",
                        fontWeight: "bold",
                      }}
                      onClick={function () {
                        addToCart(product);
                      }}
                    >
                      Add to Cart
                    </button>

                    {/* View Details */}
                    <button
                      className="btn w-100 product-button"
                      style={{
                        background: "linear-gradient(90deg, #4338ca, #7c3aed)",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "7px",
                        padding: "10px",
                        fontWeight: "bold",
                      }}
                      onClick={function () {
                        navigate(`/products/${product._id}`);
                      }}
                    >
                      View Details
                    </button>

                  </div>

                </div>

              );

            })}

            {/* No Products Found */}
            {filteredProducts.length === 0 && (

              <h4 className="text-center text-danger mt-4">
                No Products Found
              </h4>

            )}

          </div>

        )}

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
            © 2026 BigBazaar | All Rights Reserved
          </p>

        </div>

      </div>

    </div>

  );

}

export default Products;

