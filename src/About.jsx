function About() {
  return (
    <div
      style={{
        fontFamily: "Arial",
        color: "#172337",
        margin: "0",
        padding: "0",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #dbeafe, #ede9fe, #fce7f3)",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #172554, #4338ca, #7c3aed)",
          color: "white",
          textAlign: "center",
          padding: "50px 20px",
          boxShadow: "0 5px 20px rgba(49,46,129,0.2)",
        }}
      >
        <h1 style={{ fontWeight: "bold", fontSize: "36px" }}>
          About BigBazaar
        </h1>

        <p
          style={{
            color: "#fbbf24",
            fontSize: "18px",
            marginTop: "12px",
            marginBottom: "0",
          }}
        >
          Your Shopping, Our Priority!
        </p>
      </div>

      <div
        style={{
          maxWidth: "1000px",
          margin: "auto",
          padding: "35px 20px",
        }}
      >
        {/* Welcome */}
        <div
          style={{
            backgroundColor: "#ffffff",
            padding: "25px",
            borderRadius: "14px",
            boxShadow: "0 5px 18px rgba(49,46,129,0.08)",
            border: "1px solid #e0e7ff",
          }}
        >
          <h2 style={{ color: "#4338ca", fontWeight: "bold" }}>
            Welcome to BigBazaar
          </h2>

          <p
            style={{
              color: "#555",
              lineHeight: "1.8",
              marginBottom: "0",
            }}
          >
            BigBazaar is an online shopping website where
            you can find quality products at affordable
            prices. We make shopping simple, easy and
            convenient for everyone.
          </p>
        </div>

        {/* Why Choose Us */}
        <h2
          style={{
            marginTop: "35px",
            marginBottom: "20px",
            fontWeight: "bold",
            color: "#172554",
            textAlign: "center",
          }}
        >
          Why Choose Us?
        </h2>

        <div
          style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              flex: "1",
              minWidth: "200px",
              backgroundColor: "#ffffff",
              padding: "25px 20px",
              textAlign: "center",
              border: "1px solid #e0e7ff",
              borderRadius: "14px",
              boxShadow: "0 5px 18px rgba(49,46,129,0.10)",
            }}
          >
            <h3 style={{ color: "#4338ca", fontWeight: "bold" }}>
              🚚 Fast Delivery
            </h3>

            <p style={{ color: "#64748b", lineHeight: "1.7" }}>
              Get your favourite products delivered to your home.
            </p>
          </div>

          <div
            style={{
              flex: "1",
              minWidth: "200px",
              backgroundColor: "#ffffff",
              padding: "25px 20px",
              textAlign: "center",
              border: "1px solid #e0e7ff",
              borderRadius: "14px",
              boxShadow: "0 5px 18px rgba(49,46,129,0.10)",
            }}
          >
            <h3 style={{ color: "#4338ca", fontWeight: "bold" }}>
              ⭐ Quality Products
            </h3>

            <p style={{ color: "#64748b", lineHeight: "1.7" }}>
              Explore quality products for your daily needs.
            </p>
          </div>

          <div
            style={{
              flex: "1",
              minWidth: "200px",
              backgroundColor: "#ffffff",
              padding: "25px 20px",
              textAlign: "center",
              border: "1px solid #e0e7ff",
              borderRadius: "14px",
              boxShadow: "0 5px 18px rgba(49,46,129,0.10)",
            }}
          >
            <h3 style={{ color: "#4338ca", fontWeight: "bold" }}>
              💰 Best Prices
            </h3>

            <p style={{ color: "#64748b", lineHeight: "1.7" }}>
              Enjoy shopping at affordable prices.
            </p>
          </div>
        </div>

        {/* Our Mission */}
        <div
          style={{
            marginTop: "35px",
            padding: "35px 25px",
            background: "linear-gradient(135deg, #172554, #4338ca)",
            color: "white",
            borderRadius: "14px",
            textAlign: "center",
            boxShadow: "0 7px 22px rgba(49,46,129,0.18)",
          }}
        >
          <h2 style={{ fontWeight: "bold" }}>
            Our Mission
          </h2>

          <p
            style={{
              color: "#e0e7ff",
              lineHeight: "1.8",
              marginTop: "15px",
              marginBottom: "0",
            }}
          >
            Our mission is to provide a better online
            shopping experience with quality products
            and customer satisfaction.
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer
        style={{
          background: "linear-gradient(135deg, #172554, #4338ca)",
          color: "white",
          textAlign: "center",
          padding: "25px 15px",
          width: "100%",
        }}
      >
        <h4 style={{ fontWeight: "bold" }}>
          🛍️ BigBazaar
        </h4>

        <p style={{ marginBottom: "8px" }}>
          Your Shopping, Our Priority!
        </p>

        <p style={{ marginBottom: "0", fontSize: "14px" }}>
          © 2026 BigBazaar. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}

export default About;
