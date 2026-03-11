import { Link } from "react-router-dom";

function Home({ user }) {
  const containerStyle = {
    fontFamily: "Arial, sans-serif",
    color: "#333"
  };

  const heroStyle = {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    backgroundImage: "url('https://t4.ftcdn.net/jpg/05/08/07/71/360_F_508077111_ZHFjcVoXe5QGIcwY1GOcCGcru7AmeLiC.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundBlendMode: "overlay",
    color: "solid black",
    padding: "80px 20px",
    textAlign: "center",
    minHeight: "400px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    fontWeight: "300"
  };

  const heroTitleStyle = {
    fontSize: "48px",
    fontWeight: "bold",
    marginBottom: "15px",
    letterSpacing: "1px",
    textShadow: "0 2px 10px rgba(0, 0, 0, 0.2)"
  };

  const heroSubtitleStyle = {
    fontSize: "24px",
    marginBottom: "30px",
    opacity: 0.95,
    fontWeight: "300"
  };

  const ctaButtonsStyle = {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flexWrap: "wrap"
  };

  const buttonStyle = {
    padding: "14px 35px",
    fontSize: "16px",
    fontWeight: "bold",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    textDecoration: "none",
    display: "inline-block"
  };

  const primaryButtonStyle = {
    ...buttonStyle,
    background: "white",
    color: "#667eea"
  };

  const secondaryButtonStyle = {
    ...buttonStyle,
    background: "rgba(255, 255, 255, 0.2)",
    color: "white",
    border: "2px solid white"
  };

  const featuresStyle = {
    padding: "60px 20px",
    maxWidth: "1200px",
    margin: "0 auto"
  };

  const featuresTitleStyle = {
    textAlign: "center",
    fontSize: "36px",
    fontWeight: "bold",
    marginBottom: "50px",
    color: "#333"
  };

  const featureGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "30px",
    marginBottom: "40px"
  };

  const featureCardStyle = {
    background: "white",
    padding: "35px 25px",
    borderRadius: "10px",
    boxShadow: "0 5px 20px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    transition: "all 0.3s ease",
    cursor: "pointer"
  };

  const featureIconStyle = {
    fontSize: "48px",
    marginBottom: "15px"
  };

  const featureTitleStyle = {
    fontSize: "20px",
    fontWeight: "bold",
    marginBottom: "12px",
    color: "#667eea"
  };

  const featureDescriptionStyle = {
    fontSize: "15px",
    color: "#666",
    lineHeight: "1.6"
  };

  const statsStyle = {
    background: "#f8f9fa",
    padding: "60px 20px",
    textAlign: "center"
  };

  const statGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "40px",
    maxWidth: "1000px",
    margin: "0 auto"
  };

  const statBoxStyle = {
    padding: "30px"
  };

  const statNumberStyle = {
    fontSize: "36px",
    fontWeight: "bold",
    color: "#667eea",
    marginBottom: "10px"
  };

  const statLabelStyle = {
    fontSize: "16px",
    color: "#666"
  };

  const handleCardHover = (e) => {
    e.currentTarget.style.transform = "translateY(-8px)";
    e.currentTarget.style.boxShadow = "0 12px 30px rgba(0, 0, 0, 0.15)";
  };

  const handleCardHoverOut = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 5px 20px rgba(0, 0, 0, 0.1)";
  };

  return (
    <div style={containerStyle}>
      {/* Hero Section */}
      <div style={heroStyle}>
        <h1 style={heroTitleStyle}>RideShare Connect</h1>
        <h2 style={heroSubtitleStyle}>Your Smart Carpooling Platform 🚗</h2>
        {user && (
          <p style={{ fontSize: "18px", marginTop: "10px" }}>
            Welcome back, {user.name || user.email}! You are logged in as a <strong>{user.role.toLowerCase()}</strong>.
          </p>
        )}
        <div style={ctaButtonsStyle}>
          {!user && (
            <Link to="/register" style={primaryButtonStyle}>
              Get Started
            </Link>
          )}
          <Link to="/book-ride" style={secondaryButtonStyle}>
            Browse Rides
          </Link>
        </div>
        {/* inline quick search bar to kick off booking flow */}
        <div
          style={{
            marginTop: "30px",
            display: "flex",
            gap: "10px",
            justifyContent: "center",
            flexWrap: "wrap"
          }}
        >
          <input
            type="text"
            placeholder="From"
            id="home_src"
            style={{ padding: "8px", borderRadius: "4px", border: "1px solid #0b0909" }}
          />
          <input
            type="text"
            placeholder="To"
            id="home_dst"
            style={{ padding: "8px", borderRadius: "4px", border: "1px solid #060404" }}
          />
          <button
            style={{
              ...secondaryButtonStyle,
              padding: "8px 20px",
              fontSize: "14px",
              color: "black",
            }}
            onClick={() => {
              const src = document.getElementById("home_src").value;
              const dst = document.getElementById("home_dst").value;
              if (src && dst) {
                window.location.href =
                  `/book-ride?source=${encodeURIComponent(src)}&destination=${encodeURIComponent(dst)}`;
              }
            }}
          >
            Search
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div style={featuresStyle}>
        <h2 style={featuresTitleStyle}>Why Choose RideShare?</h2>
        <div style={featureGridStyle}>
          <div
            className="card"
            style={featureCardStyle}
            onMouseEnter={handleCardHover}
            onMouseLeave={handleCardHoverOut}
          >
            <div style={featureIconStyle}>💰</div>
            <div style={featureTitleStyle}>Save Money</div>
            <div style={featureDescriptionStyle}>
              Share rides and split costs with other commuters. Save up to 50% on travel expenses.
            </div>
          </div>

          <div
            className="card"
            style={featureCardStyle}
            onMouseEnter={handleCardHover}
            onMouseLeave={handleCardHoverOut}
          >
            <div style={featureIconStyle}>🌍</div>
            <div style={featureTitleStyle}>Eco-Friendly</div>
            <div style={featureDescriptionStyle}>
              Reduce carbon emissions and help the environment by carpooling with others.
            </div>
          </div>

          <div
            className="card"
            style={featureCardStyle}
            onMouseEnter={handleCardHover}
            onMouseLeave={handleCardHoverOut}
          >
            <div style={featureIconStyle}>👥</div>
            <div style={featureTitleStyle}>Connect & Share</div>
            <div style={featureDescriptionStyle}>
              Meet new people, make friends, and build a community of smart commuters.
            </div>
          </div>

          <div
            className="card"
            style={featureCardStyle}
            onMouseEnter={handleCardHover}
            onMouseLeave={handleCardHoverOut}
          >
            <div style={featureIconStyle}>⏱️</div>
            <div style={featureTitleStyle}>Save Time</div>
            <div style={featureDescriptionStyle}>
              Use HOV lanes and reduce your commute time with shared rides.
            </div>
          </div>

          <div
            className="card"
            style={featureCardStyle}
            onMouseEnter={handleCardHover}
            onMouseLeave={handleCardHoverOut}
          >
            <div style={featureIconStyle}>🔒</div>
            <div style={featureTitleStyle}>Safe & Verified</div>
            <div style={featureDescriptionStyle}>
              Verified drivers and passengers ensure a safe and trustworthy experience.
            </div>
          </div>

          <div
            className="card"
            style={featureCardStyle}
            onMouseEnter={handleCardHover}
            onMouseLeave={handleCardHoverOut}
          >
            <div style={featureIconStyle}>📱</div>
            <div style={featureTitleStyle}>Easy to Use</div>
            <div style={featureDescriptionStyle}>
              Simple booking process with real-time tracking and instant notifications.
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div style={statsStyle}>
        <div style={statGridStyle}>
          <div style={statBoxStyle}>
            <div style={statNumberStyle}>10K+</div>
            <div style={statLabelStyle}>Active Users</div>
          </div>
          <div style={statBoxStyle}>
            <div style={statNumberStyle}>50K+</div>
            <div style={statLabelStyle}>Rides Completed</div>
          </div>
          <div style={statBoxStyle}>
            <div style={statNumberStyle}>25K+</div>
            <div style={statLabelStyle}>Miles Shared</div>
          </div>
          <div style={statBoxStyle}>
            <div style={statNumberStyle}>$2M+</div>
            <div style={statLabelStyle}>Saved Together</div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      {!user && (
        <div
          style={{
            ...heroStyle,
            background: "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
            backgroundImage: "url('https://t4.ftcdn.net/jpg/05/08/07/71/360_F_508077111_ZHFjcVoXe5QGIcwY1GOcCGcru7AmeLiC.jpg')",
            backgroundBlendMode: "overlay"
          }}
        >
          <h2 style={{ fontSize: "36px", marginBottom: "20px" }}>Ready to Start Your Journey?</h2>
          <p style={{ fontSize: "18px", marginBottom: "30px", maxWidth: "600px" }}>
            Join thousands of users who are saving money and helping the environment with RideShare Connect.
          </p>
          <Link to="/register" className="btn-primary">
            Sign Up Now
          </Link>
        </div>
      )}

      {/* Footer Section */}
      <div
        style={{
          background: "#333",
          color: "#eee",
          padding: "30px 20px",
          fontSize: "14px",
          marginTop: "40px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <div style={{ flex: "1 1 300px" }}>
          <div style={{ fontStyle: "italic", marginBottom: "8px" }}>
            Developed by: Venkat Voleti
          </div>
        </div>
        <div style={{ flex: "1 1 200px", textAlign: "right" }}>
          <div>📞 9492202415</div>
          <div>📧 sainadhvoleti0921@gmail.com</div>
          <div>📍 KPHB, Hyderabad, Telangana</div>
        </div>
      </div>
    </div>
  );
}

export default Home;
