import { useState } from "react";
import API from "./api";

function CreateRide({ user }) {
  const [ride, setRide] = useState({
    driverId: user?.id || "",
    source: "",
    destination: "",
    distance: "",
    rideTime: "",
    availableSeats: "",
    pricePerSeat: "",
    vehicleInfo: ""
  });

  const [focusedInput, setFocusedInput] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // let backend create route automatically when id is missing
      await API.post("/rides", {
        driver: { id: ride.driverId },
        route: {
          source: ride.source,
          destination: ride.destination,
          distance: ride.distance || null
        },
        rideTime: ride.rideTime,
        availableSeats: ride.availableSeats,
        pricePerSeat: ride.pricePerSeat || null,
        vehicleInfo: ride.vehicleInfo || null
      });

      setSuccessMessage("Ride Created Successfully!");
      setRide({
        driverId: user?.id || "",
        source: "",
        destination: "",
        distance: "",
        rideTime: "",
        availableSeats: "",
        pricePerSeat: "",
        vehicleInfo: ""
      });
      setTimeout(() => setSuccessMessage(""), 4000);
    } catch (error) {
      alert(error.response?.data?.message || "Error creating ride");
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
    maxWidth: "500px"
  };

  const headingStyle = {
    textAlign: "center",
    color: "#333",
    marginBottom: "30px",
    fontSize: "28px",
    fontWeight: "bold",
    letterSpacing: "0.5px"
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

  const inputFocusStyle = {
    ...inputStyle,
    borderColor: "#667eea",
    boxShadow: "0 0 8px rgba(102, 126, 234, 0.3)",
    outline: "none"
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

  const [hoveredButton, setHoveredButton] = useState(false);

  return (
    <div style={containerStyle}>
      <div style={formContainerStyle}>
        <h2 style={headingStyle}>🚗 Create a Ride</h2>

        {successMessage && (
          <div style={successStyle}>
            ✓ {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={formGroupStyle}>
            <label style={labelStyle}>Driver ID</label>
            <input
              type="text"
              placeholder="Enter your driver ID"
              value={ride.driverId}
              onChange={(e) => setRide({ ...ride, driverId: e.target.value })}
              onFocus={() => setFocusedInput("driverId")}
              onBlur={() => setFocusedInput(null)}
              style={focusedInput === "driverId" ? inputFocusStyle : inputStyle}
              required
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>From (source)</label>
            <input
              type="text"
              placeholder="Starting location"
              value={ride.source}
              onChange={(e) => setRide({ ...ride, source: e.target.value })}
              onFocus={() => setFocusedInput("source")}
              onBlur={() => setFocusedInput(null)}
              style={focusedInput === "source" ? inputFocusStyle : inputStyle}
              required
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>To (destination)</label>
            <input
              type="text"
              placeholder="Destination location"
              value={ride.destination}
              onChange={(e) => setRide({ ...ride, destination: e.target.value })}
              onFocus={() => setFocusedInput("destination")}
              onBlur={() => setFocusedInput(null)}
              style={focusedInput === "destination" ? inputFocusStyle : inputStyle}
              required
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Distance (km)</label>
            <input
              type="number"
              placeholder="Approximate distance"
              value={ride.distance}
              onChange={(e) => setRide({ ...ride, distance: e.target.value })}
              onFocus={() => setFocusedInput("distance")}
              onBlur={() => setFocusedInput(null)}
              style={focusedInput === "distance" ? inputFocusStyle : inputStyle}
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Ride Date & Time</label>
            <input
              type="datetime-local"
              value={ride.rideTime}
              onChange={(e) => setRide({ ...ride, rideTime: e.target.value })}
              onFocus={() => setFocusedInput("rideTime")}
              onBlur={() => setFocusedInput(null)}
              style={focusedInput === "rideTime" ? inputFocusStyle : inputStyle}
              required
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Available Seats</label>
            <input
              type="number"
              placeholder="Number of available seats"
              min="1"
              max="7"
              value={ride.availableSeats}
              onChange={(e) => setRide({ ...ride, availableSeats: e.target.value })}
              onFocus={() => setFocusedInput("availableSeats")}
              onBlur={() => setFocusedInput(null)}
              style={focusedInput === "availableSeats" ? inputFocusStyle : inputStyle}
              required
            />
          </div>
          <div style={formGroupStyle}>
            <label style={labelStyle}>Price per Seat ($)</label>
            <input
              type="number"
              placeholder="Price per passenger"
              min="0"
              step="0.01"
              value={ride.pricePerSeat}
              onChange={(e) => setRide({ ...ride, pricePerSeat: e.target.value })}
              onFocus={() => setFocusedInput("pricePerSeat")}
              onBlur={() => setFocusedInput(null)}
              style={focusedInput === "pricePerSeat" ? inputFocusStyle : inputStyle}
            />
          </div>
          <div style={formGroupStyle}>
            <label style={labelStyle}>Vehicle Details</label>
            <input
              type="text"
              placeholder="Car model / plate etc."
              value={ride.vehicleInfo}
              onChange={(e) => setRide({ ...ride, vehicleInfo: e.target.value })}
              onFocus={() => setFocusedInput("vehicleInfo")}
              onBlur={() => setFocusedInput(null)}
              style={focusedInput === "vehicleInfo" ? inputFocusStyle : inputStyle}
            />
          </div>

          <button
            type="submit"
            style={hoveredButton ? { ...buttonStyle, transform: "translateY(-2px)", boxShadow: "0 10px 20px rgba(102, 126, 234, 0.3)" } : buttonStyle}
            onMouseEnter={() => setHoveredButton(true)}
            onMouseLeave={() => setHoveredButton(false)}
          >
            Create Ride
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateRide;