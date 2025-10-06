import React from "react";
import { useNavigate } from "react-router-dom";
function Dashboard() {
 const navigate = useNavigate();
 const handleLogout = () => {
   localStorage.removeItem("token");
   alert("Logged out successfully.");
   navigate("/");
 };
 return (
<div style={{ textAlign: "center", marginTop: "50px" }}>
<h2>Welcome to Poker Planner Dashboard </h2>
<p>You are logged in!</p>
<button onClick={handleLogout} style={{ padding: "10px 20px", marginTop: "20px" }}>
       Logout
</button>
</div>
 );
}
export default Dashboard;