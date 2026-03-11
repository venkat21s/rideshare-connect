import { useEffect, useState } from "react";
import API from "./api";

function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    // Get user from localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!user) return;

    const fetchBookings = async () => {
      try {
        let res;
        if (user.role === "DRIVER") {
          // Drivers see all bookings for their rides
          res = await API.get(`/bookings/driver-bookings?driverId=${user.id}`);
        } else {
          // Riders see only their own bookings
          res = await API.get(`/bookings/my-bookings?riderId=${user.id}`);
        }
        setBookings(res.data);
        setLoading(false);
      } catch (err) {
        console.log(err);
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user]);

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

      // Refresh bookings after action
      const res = await API.get(`/bookings/driver-bookings?driverId=${user.id}`);
      setBookings(res.data);
      setActionLoading(null);
    } catch (error) {
      alert(error.response?.data?.message || `Error ${decision}ing booking`);
      setActionLoading(null);
    }
  };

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

  const gridContainerStyle = {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
    gap: "25px"
  };

  const cardStyle = {
    background: "white",
    borderRadius: "10px",
    boxShadow: "0 4px 15px rgba(0, 0, 0, 0.1)",
    padding: "25px",
    transition: "all 0.3s ease",
    cursor: "pointer",
    border: "2px solid transparent"
  };

  const infoRowStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "15px",
    paddingBottom: "12px",
    borderBottom: "1px solid #eee"
  };

  const labelStyle = {
    fontWeight: "bold",
    color: "#667eea",
    fontSize: "14px",
    minWidth: "100px"
  };

  const valueStyle = {
    color: "#333",
    fontSize: "15px",
    fontWeight: "500"
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "CONFIRMED":
        return { background: "#d4edda", color: "#155724", border: "#c3e6cb" };
      case "PENDING":
        return { background: "#fff3cd", color: "#856404", border: "#ffeaa7" };
      case "CANCELLED":
        return { background: "#f8d7da", color: "#721c24", border: "#f5c6cb" };
      case "COMPLETED":
        return { background: "#d1ecf1", color: "#0c5460", border: "#bee5eb" };
      default:
        return { background: "#e2e3e5", color: "#383d41", border: "#d6d8db" };
    }
  };

  const statusBadgeStyle = (status) => {
    const colors = getStatusColor(status);
    return {
      display: "inline-block",
      padding: "8px 16px",
      borderRadius: "25px",
      fontSize: "13px",
      fontWeight: "bold",
      backgroundColor: colors.background,
      color: colors.color,
      border: `2px solid ${colors.border}`,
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

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>
          {user?.role === "DRIVER" ? "📋 Booking Requests" : "📋 My Bookings"}
        </h1>
        <p style={subtitleStyle}>
          {user?.role === "DRIVER" 
            ? "Manage booking requests for your rides" 
            : "View and manage all your ride bookings"}
        </p>
        <p style={{ fontSize: "18px", color: "#667eea", fontWeight: "bold" }}>
          Total Bookings: {bookings.length}
        </p>
      </div>

      {loading ? (
        <div style={emptyStateStyle}>
          <div style={emptyIconStyle}>⏳</div>
          <h3>Loading your bookings...</h3>
        </div>
      ) : bookings.length === 0 ? (
        <div style={emptyStateStyle}>
          <div style={emptyIconStyle}>📭</div>
          <h3>No Bookings Yet</h3>
          <p>You haven't made any ride bookings. Start by booking a ride!</p>
        </div>
      ) : (
        <div style={gridContainerStyle}>
          {bookings.map(b => (
            <div
              key={b.id}
              style={cardStyle}
              onMouseEnter={handleCardHover}
              onMouseLeave={handleCardHoverOut}
            >
              <div style={infoRowStyle}>
                <span style={labelStyle}>Booking ID</span>
                <span style={valueStyle}>#{b.id}</span>
              </div>
              
              <div style={infoRowStyle}>
                <span style={labelStyle}>Ride ID</span>
                <span style={valueStyle}>#{b.ride.id}</span>
              </div>

              <div style={infoRowStyle}>
                <span style={labelStyle}>Route</span>
                <span style={valueStyle}>
                  {b.ride.route.source} → {b.ride.route.destination}
                </span>
              </div>

              <div style={infoRowStyle}>
                <span style={labelStyle}>Departure</span>
                <span style={valueStyle}>{new Date(b.ride.rideTime).toLocaleString()}</span>
              </div>

              <div style={infoRowStyle}>
                <span style={labelStyle}>Price</span>
                <span style={valueStyle}>${b.ride.pricePerSeat || "N/A"}</span>
              </div>

              {b.ride.vehicleInfo && (
                <div style={infoRowStyle}>
                  <span style={labelStyle}>Vehicle</span>
                  <span style={valueStyle}>{b.ride.vehicleInfo}</span>
                </div>
              )}

              {user?.role === "DRIVER" ? (
                // DRIVER VIEW: Show rider info and accept/decline buttons
                <>
                  <div style={infoRowStyle}>
                    <span style={labelStyle}>Rider Name</span>
                    <span style={valueStyle}>{b.rider.name}</span>
                  </div>
                  
                  <div style={infoRowStyle}>
                    <span style={labelStyle}>Rider Email</span>
                    <span style={valueStyle}>{b.rider.email}</span>
                  </div>

                  <div style={{ ...infoRowStyle, borderBottom: "none", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={labelStyle}>Status</span>
                    <div style={statusBadgeStyle(b.bookingStatus)}>
                      {b.bookingStatus}
                    </div>
                  </div>

                  {b.bookingStatus === "PENDING" && (
                    <div style={{
                      display: "flex",
                      gap: "10px",
                      marginTop: "15px",
                      borderTop: "1px solid #eee",
                      paddingTop: "15px"
                    }}>
                      <button
                        onClick={() => handleDriverDecision(b.id, "ACCEPTED")}
                        disabled={actionLoading === b.id}
                        className="btn-primary"
                        style={{ flex: 1, padding: "10px" }}
                      >
                        {actionLoading === b.id ? "Processing..." : "✓ Accept"}
                      </button>
                      <button
                        onClick={() => handleDriverDecision(b.id, "REJECTED")}
                        disabled={actionLoading === b.id}
                        className="btn-secondary"
                        style={{ flex: 1, padding: "10px" }}
                      >
                        {actionLoading === b.id ? "Processing..." : "✕ Decline"}
                      </button>
                    </div>
                  )}
                </>
              ) : (
                // RIDER VIEW: Show driver info and status only
                <>
                  <div style={infoRowStyle}>
                    <span style={labelStyle}>Driver Name</span>
                    <span style={valueStyle}>{b.ride.driver.name}</span>
                  </div>

                  <div style={{ ...infoRowStyle, borderBottom: "none", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={labelStyle}>Status</span>
                    <div style={statusBadgeStyle(b.bookingStatus)}>
                      {b.bookingStatus}
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Bookings;