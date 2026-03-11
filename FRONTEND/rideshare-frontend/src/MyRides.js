import { useEffect, useState } from "react";
import API from "./api";

function MyRides({ user }) {
  const [rides, setRides] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    if (!user || user.role !== "DRIVER") {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        // Fetch driver's rides
        const ridesRes = await API.get(`/rides/driver/${user.id}`);
        setRides(ridesRes.data);

        // Fetch bookings for this driver's rides
        const bookingsRes = await API.get(`/bookings/driver-bookings?driverId=${user.id}`);
        setBookings(bookingsRes.data);
        
        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);

  const containerStyle = {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
    padding: "40px 20px",
    fontFamily: "Arial, sans-serif"
  };

  const headerStyle = {
    maxWidth: "1200px",
    margin: "0 auto 40px",
    textAlign: "center"
  };

  const titleStyle = {
    fontSize: "36px",
    fontWeight: "bold",
    color: "#333",
    marginBottom: "10px"
  };

  const subtitleStyle = {
    fontSize: "16px",
    color: "#666",
    marginBottom: "20px"
  };

  const mainContainerStyle = {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))",
    gap: "30px"
  };

  const rideCardStyle = {
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
    padding: "25px",
    transition: "all 0.3s ease",
    border: "2px solid transparent"
  };

  const rideHeaderStyle = {
    borderBottom: "3px solid #667eea",
    paddingBottom: "15px",
    marginBottom: "15px"
  };

  const rideRouteStyle = {
    fontSize: "18px",
    fontWeight: "bold",
    color: "#333",
    marginBottom: "8px"
  };

  const rideInfoStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "8px 0",
    fontSize: "14px",
    color: "#666",
    borderBottom: "1px solid #eee"
  };

  const rideInfoLabelStyle = {
    fontWeight: "600",
    color: "#667eea"
  };

  const passengersContainerStyle = {
    marginTop: "20px",
    borderTop: "2px solid #f0f0f0",
    paddingTop: "15px"
  };

  const passengersHeaderStyle = {
    fontSize: "16px",
    fontWeight: "bold",
    color: "#333",
    marginBottom: "12px"
  };

  const passengerListStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  };

  const passengerItemStyle = {
    background: "#f9f9f9",
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #eee",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  };

  const passengerNameStyle = {
    fontSize: "14px",
    fontWeight: "600",
    color: "#333"
  };

  const passengerEmailStyle = {
    fontSize: "12px",
    color: "#666",
    marginTop: "4px"
  };

  const statusBadgeStyle = (status) => {
    let bgColor = "#e2e3e5";
    let textColor = "#383d41";

    if (status === "ACCEPTED") {
      bgColor = "#d4edda";
      textColor = "#155724";
    } else if (status === "REJECTED") {
      bgColor = "#f8d7da";
      textColor = "#721c24";
    } else if (status === "PENDING") {
      bgColor = "#fff3cd";
      textColor = "#856404";
    }

    return {
      display: "inline-block",
      padding: "5px 12px",
      borderRadius: "20px",
      fontSize: "11px",
      fontWeight: "bold",
      backgroundColor: bgColor,
      color: textColor,
      textTransform: "uppercase"
    };
  };

  const emptyStateStyle = {
    textAlign: "center",
    padding: "60px 20px",
    color: "#666"
  };

  const emptyIconStyle = {
    fontSize: "64px",
    marginBottom: "20px"
  };

  const handleCardHover = (e) => {
    e.currentTarget.style.transform = "translateY(-8px)";
    e.currentTarget.style.boxShadow = "0 12px 25px rgba(0, 0, 0, 0.15)";
    e.currentTarget.style.borderColor = "#667eea";
  };

  const handleCardHoverOut = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.1)";
    e.currentTarget.style.borderColor = "transparent";
  };

  // allow drivers to accept / reject passenger bookings directly from their rides page
  const handleDriverDecision = async (bookingId, decision) => {
    if (!user || user.role !== "DRIVER") {
      alert("Only drivers can make this action");
      return;
    }

    setActionLoading(bookingId);
    try {
      await API.put(`/bookings/${bookingId}/driver-decision`, null, {
        params: {
          driverId: user.id,
          decision: decision
        }
      });

      // refresh the bookings list after changing status
      const res = await API.get(`/bookings/driver-bookings?driverId=${user.id}`);
      setBookings(res.data);
      setActionLoading(null);
    } catch (error) {
      alert(error.response?.data?.message || `Error ${decision}ing booking`);
      setActionLoading(null);
    }
  };

  if (!user || user.role !== "DRIVER") {
    return (
      <div style={containerStyle}>
        <div style={emptyStateStyle}>
          <div style={emptyIconStyle}>🚫</div>
          <h3>Access Denied</h3>
          <p>Only drivers can access this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>🚗 My Rides</h1>
        <p style={subtitleStyle}>View your created rides and passenger bookings</p>
        <p style={{ fontSize: "18px", color: "#667eea", fontWeight: "bold" }}>
          Total Rides: {rides.length}
        </p>
      </div>

      {loading ? (
        <div style={emptyStateStyle}>
          <div style={emptyIconStyle}>⏳</div>
          <h3>Loading your rides...</h3>
        </div>
      ) : rides.length === 0 ? (
        <div style={emptyStateStyle}>
          <div style={emptyIconStyle}>🚗</div>
          <h3>No Rides Yet</h3>
          <p>You haven't created any rides. Create one to start earning!</p>
        </div>
      ) : (
        <div style={mainContainerStyle}>
          {rides.map(ride => (
            <div
              key={ride.id}
              className="card"
              style={rideCardStyle}
              onMouseEnter={handleCardHover}
              onMouseLeave={handleCardHoverOut}
            >
              {/* Ride Header */}
              <div style={rideHeaderStyle}>
                <div style={rideRouteStyle}>
                  📍 {ride.route.source} → {ride.route.destination}
                </div>
                <div style={{ fontSize: "12px", color: "#999", marginTop: "4px" }}>
                  Ride #{ride.id}
                </div>
              </div>

              {/* Ride Details */}
              <div>
                <div style={rideInfoStyle}>
                  <span style={rideInfoLabelStyle}>🕐 Departure</span>
                  <span>{new Date(ride.rideTime).toLocaleString()}</span>
                </div>

                <div style={rideInfoStyle}>
                  <span style={rideInfoLabelStyle}>💺 Available Seats</span>
                  <span style={{ fontWeight: "bold", color: "#667eea" }}>
                    {ride.availableSeats} / {ride.totalSeats || "N/A"}
                  </span>
                </div>

                <div style={rideInfoStyle}>
                  <span style={rideInfoLabelStyle}>💰 Price per Seat</span>
                  <span>${ride.pricePerSeat || "N/A"}</span>
                </div>

                {ride.route.distance && (
                  <div style={rideInfoStyle}>
                    <span style={rideInfoLabelStyle}>📏 Distance</span>
                    <span>{ride.route.distance} km</span>
                  </div>
                )}

                {ride.vehicleInfo && (
                  <div style={rideInfoStyle}>
                    <span style={rideInfoLabelStyle}>🚙 Vehicle</span>
                    <span>{ride.vehicleInfo}</span>
                  </div>
                )}

                <div style={rideInfoStyle}>
                  <span style={rideInfoLabelStyle}>Status</span>
                  <span style={{
                    fontWeight: "bold",
                    color: ride.status === "ACTIVE" ? "#28a745" : "#dc3545"
                  }}>
                    {ride.status}
                  </span>
                </div>
              </div>

              {/* Passengers Section */}
              <div style={passengersContainerStyle}>
                <div style={passengersHeaderStyle}>
                  👥 Passengers Booked ({bookings.filter(b => b.ride.id === ride.id).length})
                </div>
                <div style={passengerListStyle}>
                  {bookings.filter(b => b.ride.id === ride.id).length > 0 ? (
                    bookings.filter(b => b.ride.id === ride.id).map(booking => (
                      <div key={booking.id} style={passengerItemStyle}>
                        <div>
                          <div style={passengerNameStyle}>
                            {booking.rider.name}
                          </div>
                          <div style={passengerEmailStyle}>
                            📧 {booking.rider.email}
                          </div>
                          {booking.rider.mobileNumber && (
                            <div style={passengerEmailStyle}>
                              📞 {booking.rider.mobileNumber}
                            </div>
                          )}
                        </div>
                        <div style={{display: "flex", alignItems: "center", gap: "10px"}}>
                          <div style={statusBadgeStyle(booking.bookingStatus)}>
                            {booking.bookingStatus}
                          </div>

                          {/* only show action buttons when driver is viewing their own rides */}
                          {user && user.role === "DRIVER" && booking.bookingStatus === "PENDING" && (
                            <div style={{ display: "flex", gap: "6px" }}>
                              <button
                                onClick={() => handleDriverDecision(booking.id, "ACCEPTED")}
                                disabled={actionLoading === booking.id}
                                className="btn-primary"
                                style={{ flex: 1, padding: "6px 10px", fontSize: "12px" }}
                              >
                                {actionLoading === booking.id ? "..." : "✓"}
                              </button>
                              <button
                                onClick={() => handleDriverDecision(booking.id, "REJECTED")}
                                disabled={actionLoading === booking.id}
                                className="btn-danger"
                                style={{ flex: 1, padding: "6px 10px", fontSize: "12px" }}
                              >
                                {actionLoading === booking.id ? "..." : "✕"}
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <p style={{ fontSize: "12px", color: "#999", margin: 0 }}>
                      No bookings yet
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyRides;
