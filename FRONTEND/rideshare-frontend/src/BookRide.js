import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import API from "./api";

function BookRide({ user }) {
  // filter / search state
  const [filters, setFilters] = useState({
    source: "",
    destination: "",
    maxPrice: "",
    minSeats: ""
  });

  const [results, setResults] = useState([]);
  const [loadingSearch, setLoadingSearch] = useState(false);
  const [searched, setSearched] = useState(false);
  const [selectedRide, setSelectedRide] = useState(null);

  // booking result
  const [successMessage, setSuccessMessage] = useState("");
  const [hoveredButton, setHoveredButton] = useState(false);

  // try to keep rider id from logged in user but allow editing if not present
  const [riderId, setRiderId] = useState(user?.id || "");

  // if we were given query params from home page, preload filters
  const location = useLocation();
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const newF = { ...filters };
    ["source", "destination", "maxPrice", "minSeats"].forEach(k => {
      const v = params.get(k);
      if (v) newF[k] = v;
    });
    setFilters(newF);
  }, [location.search]); // eslint-disable-line react-hooks/exhaustive-deps

  const fetchResults = async () => {
    if (!filters.source || !filters.destination) {
      return;
    }

    setLoadingSearch(true);
    try {
      const params = { ...filters };
      if (!params.maxPrice) delete params.maxPrice;
      if (!params.minSeats) delete params.minSeats;
      const res = await API.get("/rides/search", { params });
      setResults(res.data);
      setSearched(true);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch rides");
    } finally {
      setLoadingSearch(false);
    }
  };

  // refresh results periodically
  useEffect(() => {
    if (results.length > 0) {
      const id = setInterval(fetchResults, 30000);
      return () => clearInterval(id);
    }
  }, [results]); // eslint-disable-line react-hooks/exhaustive-deps

  // open SSE channel for real‑time ride announcements
  useEffect(() => {
    const source = new EventSource(API.defaults.baseURL + "/rides/stream");
    source.addEventListener("newRide", () => {
      // simply refresh the list when any new ride arrives
      fetchResults();
    });

    source.onerror = () => {
      source.close();
    };

    return () => source.close();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps


  const handleBooking = async () => {
    if (!selectedRide || !riderId) {
      alert("Please select a ride and provide your rider ID");
      return;
    }

    try {
      await API.post("/bookings", {
        ride: { id: selectedRide.id },
        rider: { id: parseInt(riderId) }
      });

      setSuccessMessage("Booking Created Successfully! 🎉");
      setSelectedRide(null);
      // keep riderId so user can book another ride without retyping
      // refresh list to reflect seat count change
      fetchResults();
      setTimeout(() => setSuccessMessage(""), 4000);
    } catch (error) {
      alert(error.response?.data?.message || "Error creating booking");
    }
  };


  const containerStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "20px"
  };

  const formContainerStyle = {
    background: "white",
    padding: "50px 40px",
    borderRadius: "10px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
    width: "100%",
    maxWidth: "450px"
  };

  const headingStyle = {
    textAlign: "center",
    color: "#333",
    marginBottom: "30px",
    fontSize: "28px",
    fontWeight: "bold",
    letterSpacing: "0.5px"
  };

  const subheadingStyle = {
    textAlign: "center",
    color: "#666",
    marginBottom: "30px",
    fontSize: "16px"
  };

  const formGroupStyle = {
    marginBottom: "22px"
  };

  const labelStyle = {
    display: "block",
    marginBottom: "8px",
    color: "#555",
    fontWeight: "600",
    fontSize: "14px"
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 15px",
    border: "2px solid #e0e0e0",
    borderRadius: "6px",
    fontSize: "16px",
    boxSizing: "border-box",
    transition: "all 0.3s ease",
    fontFamily: "inherit"
  };

  const buttonStyle = {
    width: "100%",
    padding: "13px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.3s ease",
    marginTop: "10px",
    letterSpacing: "0.5px"
  };

  const successStyle = {
    background: "#d4edda",
    color: "#155724",
    padding: "12px 15px",
    borderRadius: "6px",
    marginBottom: "20px",
    border: "2px solid #c3e6cb",
    textAlign: "center",
    fontWeight: "600"
  };

  const infoBoxStyle = {
    background: "#f0f4ff",
    padding: "15px",
    borderRadius: "6px",
    marginBottom: "25px",
    border: "2px solid #e0e6ff",
    fontSize: "14px",
    color: "#555"
  };

  return (
    <div style={containerStyle}>
      <div style={formContainerStyle}>
        <h2 style={headingStyle}>🚗 Search & Book a Ride</h2>
        <p style={subheadingStyle}>Enter locations and times to find available rides</p>

        {successMessage && (
          <div style={successStyle}>✓ {successMessage}</div>
        )}

        {/* search filters */}
        <div style={infoBoxStyle}>
          <strong>📍 Tip:</strong> Use the search form below to browse rides; select one to book.
        </div>

        <div style={formGroupStyle}>
          <label style={labelStyle}>From</label>
          <input
            type="text"
            placeholder="Source city or address"
            value={filters.source}
            onChange={(e) => setFilters({ ...filters, source: e.target.value })}
            style={inputStyle}
          />
        </div>
        <div style={formGroupStyle}>
          <label style={labelStyle}>To</label>
          <input
            type="text"
            placeholder="Destination city or address"
            value={filters.destination}
            onChange={(e) => setFilters({ ...filters, destination: e.target.value })}
            style={inputStyle}
          />
        </div>

        <div style={formGroupStyle}>
          <label style={labelStyle}>Max Price ($)</label>
          <input
            type="number"
            step="0.01"
            placeholder="optional"
            value={filters.maxPrice || ""}
            onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
            style={inputStyle}
          />
        </div>
        <div style={formGroupStyle}>
          <label style={labelStyle}>Min Seats</label>
          <input
            type="number"
            placeholder="optional"
            min="1"
            value={filters.minSeats || ""}
            onChange={(e) => setFilters({ ...filters, minSeats: e.target.value })}
            style={inputStyle}
          />
        </div>
        <button
          onClick={fetchResults}
          style={hoveredButton ? { ...buttonStyle, transform: "translateY(-2px)", boxShadow: "0 10px 20px rgba(102, 126, 234, 0.3)" } : buttonStyle}
          onMouseEnter={() => setHoveredButton(true)}
          onMouseLeave={() => setHoveredButton(false)}
        >
          {loadingSearch ? "Searching..." : "Search Rides"}
        </button>

        {/* results list */}
        {results.length > 0 ? (
          <div style={{ marginTop: "30px" }}>
            <h3 style={{ textAlign: "center", color: "#333" }}>Available Rides</h3>
            {results.map(r => (
              <div
                key={r.id}
                className="card"
                style={{
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  padding: "15px",
                  marginBottom: "15px",
                  background: selectedRide?.id === r.id ? "#eef" : "white"
                }}
              >
                <p><strong>Ride #{r.id}</strong></p>
                <p>
                  {r.route.source} → {r.route.destination} | {new Date(r.rideTime).toLocaleString()}
                </p>
                <p>Seats: {r.availableSeats} | Price: ${r.pricePerSeat || "N/A"}</p>
                {r.route.distance && (
                  <p>Distance: {r.route.distance} km</p>
                )}
                {r.vehicleInfo && (
                  <p>Vehicle: {r.vehicleInfo}</p>
                )}
                <p>Driver: {r.driver?.name || "#" + r.driver?.id}</p>
                <button
                  onClick={() => setSelectedRide(r)}
                  className="btn-secondary"
                  style={{ width: "auto", padding: "8px 20px", marginTop: "8px" }}
                >
                  {selectedRide?.id === r.id ? "Selected" : "Select"}
                </button>
              </div>
            ))}
          </div>
        ) : (
          searched && !loadingSearch && (
            <p style={{ textAlign: "center", marginTop: "20px", color: "#333" }}>
              No rides matched your criteria.
            </p>
          )
        )}

        {/* booking section once ride selected */}
        {selectedRide && (
          <div style={{ marginTop: "30px" }}>
            <h3 style={{ textAlign: "center", color: "#333" }}>Confirm Booking</h3>
            <div style={formGroupStyle}>
              <label style={labelStyle}>Rider ID</label>
              <input
                type="number"
                placeholder="Your rider ID"
                value={riderId}
                onChange={(e) => setRiderId(e.target.value)}
                style={inputStyle}
              />
            </div>
            <button
              onClick={handleBooking}
              className="btn-primary"
              style={hoveredButton ? { ...buttonStyle, transform: "translateY(-2px)", boxShadow: "0 10px 20px rgba(102, 126, 234, 0.3)" } : buttonStyle}
              onMouseEnter={() => setHoveredButton(true)}
              onMouseLeave={() => setHoveredButton(false)}
            >
              Book Ride #{selectedRide.id}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default BookRide;