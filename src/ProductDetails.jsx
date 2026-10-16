

import { useParams, useNavigate } from "react-router-dom";

import Laptop from "./assets/laptop.png";
import Watch from "./assets/watch.avif";
import Mobile from "./assets/mobile.avif";
import Headphones from "./assets/headphones.png";
import Keyboard from "./assets/keyboard.jpg";
import Mouse from "./assets/mouse.jpg";
import Speaker from "./assets/speaker.jpg";
import Tablet from "./assets/tablet.webp";
import Camera from "./assets/camera.jpg";

function ProductDetails({ cart, setCart }) {
  const { id } = useParams();
  const navigate = useNavigate();

  let name = "";
  let price = "";
  let description = "";
  let image = Laptop;

  if (id === "1") {
    name = "Laptop";
    price = "50,000";
    description = "Powerful laptop for work and study.";
    image = Laptop;
  } else if (id === "2") {
    name = "Smart Watch";
    price = "3,000";
    description = "Stylish watch with smart features.";
    image = Watch;
  } else if (id === "3") {
    name = "Mobile Phone";
    price = "25,000";
    description = "Latest smartphone for everyone.";
    image = Mobile;
  } else if (id === "4") {
    name = "Headphones";
    price = "1,500";
    description = "Enjoy clear music and sound.";
    image = Headphones;
  } else if (id === "5") {
    name = "Keyboard";
    price = "800";
    description = "Comfortable typing experience.";
    image = Keyboard;
  } else if (id === "6") {
    name = "Wireless Mouse";
    price = "500";
    description = "Easy and smooth navigation.";
    image = Mouse;
  } else if (id === "7") {
    name = "Bluetooth Speaker";
    price = "2,000";
    description = "Portable speaker with rich sound.";
    image = Speaker;
  } else if (id === "8") {
    name = "Tablet";
    price = "18,000";
    description = "Perfect for study and entertainment.";
    image = Tablet;
  } else if (id === "9") {
    name = "Camera";
    price = "30,000";
    description = "Capture your favourite moments.";
    image = Camera;
  }

  function addToCart() {
    let found = false;
    let newCart = [];

    for (let i = 0; i < cart.length; i++) {
      if (cart[i].name === name) {
        newCart.push({
          ...cart[i],
          quantity: cart[i].quantity + 1
        });

        found = true;
      } else {
        newCart.push(cart[i]);
      }
    }

    if (found === false) {
      newCart.push({
        name: name,
        price: Number(price.replace(",", "")),
        image: image,
        quantity: 1
      });
    }

    setCart(newCart);
    navigate("/card");
  }

  return (
    <div className="container mt-5">
      <div className="card p-4">
        <div className="row align-items-center">

          <div className="col-md-6">
            <img
              src={image}
              alt={name}
              className="img-fluid"
              style={{ height: "300px", objectFit: "contain" }}
            />
          </div>

          <div className="col-md-6">
            <h2>{name}</h2>

            <h3 className="text-success">₹{price}</h3>

            <p>{description}</p>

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