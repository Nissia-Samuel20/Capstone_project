import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
function Register() {
 const [username, setUsername] = useState("");
 const [password, setPassword] = useState("");
 const navigate = useNavigate();
 const handleRegister = async (e) => {
   e.preventDefault();
   try {
     await API.post("/auth/register", { username, password });
     alert("Registration successful! Please login.");
     navigate("/");
   } catch (err) {
     alert("Registration failed. Try again.");
   }
 };
 return (
<div style={styles.container}>
<h2 style={styles.title}>Poker Planner - Register</h2>
<form onSubmit={handleRegister} style={styles.form}>
<input
         type="text"
         placeholder="Username"
         value={username}
         onChange={(e) => setUsername(e.target.value)}
         style={styles.input}
       />
<input
         type="password"
         placeholder="Password"
         value={password}
         onChange={(e) => setPassword(e.target.value)}
         style={styles.input}
       />
<button type="submit" style={styles.button}>Register</button>
</form>
<p>Already have an account? <Link to="/">Login here</Link></p>
</div>
 );
}
const styles = {
 container: { textAlign: "center", marginTop: "50px" },
 title: { marginBottom: "20px" },
 form: { display: "inline-block" },
 input: { display: "block", margin: "10px auto", padding: "8px", width: "200px" },
 button: { padding: "10px 20px", marginTop: "10px" }
};
export default Register;