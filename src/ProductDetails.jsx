
import { useParams, useNavigate } from "react-router-dom";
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

function ProductDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // Image Mapping
  const imageMap = {

    // Existing Products
    "laptop.png": Laptop,
    "watch.avif": Watch,
    "mobile.avif": Mobile,
    "headphones.png": Headphones,
    "keyboard.jpg": Keyboard,
    "mouse.jpg": Mouse,
    "speaker.jpg": Speaker,
    "tablet.webp": Tablet,
    "camera.jpg": Camera,

    // Fashion
    "shirt.jpg": Shirt,
    "jeans.jpg": Jeans,
    "shoes.jpg": Shoes,
    "handbag.jpg": Handbag,
    "fashionwatch.jpg": FashionWatch,
    "sunglasses.jpg": Sunglasses,

    // Grocery
    "rice.jpg": Rice,
    "oil.jpg": Oil,
    "sugar.jpg": Sugar,
    "flour.jpg": Flour,
    "fruits.jpg": Fruits,
    "vegetables.jpg": Vegetables,

    // Furniture
    "sofa.jpg": Sofa,
    "chair.jpg": Chair,
    "table.jpg": Table,
    "bed.jpg": Bed,
    "wardrobe.jpg": Wardrobe,
    "bookshelf.jpg": Bookshelf

  };

  // Get Product from Backend
  useEffect(function () {

    axios.get("https://bigbazaar-backend.onrender.com/products/get")
      .then(function (response) {

        let foundProduct = null;

        for (let i = 0; i < response.data.length; i++) {

          if (response.data[i]._id === id) {
            foundProduct = response.data[i];
            break;
          }

        }

        setProduct(foundProduct);
        setLoading(false);

      })
      .catch(function () {
        alert("Product Loading Failed");
        setLoading(false);
      });

  }, [id]);

  // Add to Cart
  function addToCart() {

    let cartProduct = {
      productId: product._id,
      name: product.name,
      price: Number(product.price),
      image: product.image,
      quantity: 1
    };

    axios.post("https://bigbazaar-backend.onrender.com/cart/add", cartProduct)
      .then(function () {
        navigate("/card");
      })
      .catch(function () {
        alert("Product Add Failed!");
      });

  }

  if (loading) {
    return (
      <h3 className="text-center mt-5">
        Loading Product...
      </h3>
    );
  }

  if (!product) {
    return (
      <h3 className="text-center mt-5">
        Product Not Found
      </h3>
    );
  }

  return (
    <div className="container mt-5">

      <div className="card p-4">

        <div className="row align-items-center">

          <div className="col-md-6">

            <img
              src={imageMap[product.image] || product.image}
              alt={product.name}
              className="img-fluid"
              style={{
                height: "300px",
                objectFit: "contain"
              }}
            />

          </div>

          <div className="col-md-6">

            <h2>{product.name}</h2>

            <h3 className="text-success">
              ₹{Number(product.price).toLocaleString("en-IN")}
            </h3>

            <p>{product.description}</p>

            <button
              className="btn btn-warning"
              onClick={addToCart}
            >
              Add to Cart
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;

