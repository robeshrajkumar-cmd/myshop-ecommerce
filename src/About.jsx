
function About() {
  return (
    <div style={{
      fontFamily: "Arial",
      color: "#172337",
      margin: "0",
      padding: "0"
    }}>

      <div style={{
        backgroundColor: "#172337",
        color: "white",
        textAlign: "center",
        padding: "40px 20px"
      }}>
        <h1>About MyShop</h1>

        <p style={{
          color: "#ffbf00",
          fontSize: "18px"
        }}>
          Your Shopping, Our Priority!
        </p>
      </div>

      <div style={{
        maxWidth: "1000px",
        margin: "auto",
        padding: "30px 20px"
      }}>

        <h2>Welcome to MyShop</h2>

        <p style={{
          color: "#555",
          lineHeight: "1.8"
        }}>
          MyShop is an online shopping website where
          you can find quality products at affordable
          prices. We make shopping simple, easy and
          convenient for everyone.
        </p>

        <h2 style={{ marginTop: "30px" }}>
          Why Choose Us?
        </h2>

        <div style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginTop: "20px"
        }}>

          <div style={{
            flex: "1",
            minWidth: "200px",
            backgroundColor: "#f5f6f8",
            padding: "20px",
            textAlign: "center",
            border: "1px solid #ddd",
            borderRadius: "8px"
          }}>
            <h3>🚚 Fast Delivery</h3>
            <p>Get your favourite products delivered to your home.</p>
          </div>

          <div style={{
            flex: "1",
            minWidth: "200px",
            backgroundColor: "#f5f6f8",
            padding: "20px",
            textAlign: "center",
            border: "1px solid #ddd",
            borderRadius: "8px"
          }}>
            <h3>⭐ Quality Products</h3>
            <p>Explore quality products for your daily needs.</p>
          </div>

          <div style={{
            flex: "1",
            minWidth: "200px",
            backgroundColor: "#f5f6f8",
            padding: "20px",
            textAlign: "center",
            border: "1px solid #ddd",
            borderRadius: "8px"
          }}>
            <h3>💰 Best Prices</h3>
            <p>Enjoy shopping at affordable prices.</p>
          </div>

        </div>

        <div style={{
          marginTop: "30px",
          padding: "25px",
          backgroundColor: "#fff6df",
          borderRadius: "8px",
          textAlign: "center"
        }}>
          <h2>Our Mission</h2>

          <p style={{
            color: "#555",
            lineHeight: "1.8"
          }}>
            Our mission is to provide a better online
            shopping experience with quality products
            and customer satisfaction.
          </p>
        </div>

      </div>

    </div>
  );
}

export default About;

