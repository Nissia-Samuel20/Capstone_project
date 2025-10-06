import React, { useState } from "react";

import { useNavigate, Link } from "react-router-dom";

import API from "../services/api";

function Login() {

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const res = await API.post("/auth/login", { username, password });

      localStorage.setItem("token", res.data.token);

      alert("Login successful!");

      navigate("/dashboard");

    } catch (err) {

      alert("Login failed. Please check credentials.");

    }

  };

  return (
<div style={styles.container}>
<h2 style={styles.title}>Poker Planner - Login</h2>
<form onSubmit={handleLogin} style={styles.form}>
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
<button type="submit" style={styles.button}>Login</button>
</form>
<p>New user? <Link to="/register">Register here</Link></p>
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

export default Login;
 