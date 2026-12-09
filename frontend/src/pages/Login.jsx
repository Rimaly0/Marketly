// useState stores the typed values; useNavigate lets us change page from code
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

// Base URL of our backend API
const API_URL = "http://localhost:3000/api";

function Login() {
  // One state variable per input, plus one for an error message
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Runs when the user clicks the Login button
  async function handleSubmit(e) {
    // Stop the browser from reloading the page
    e.preventDefault();
    setError("");

    try {
      // Send email and password to POST /api/auth/login as JSON
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      // A wrong email or password comes back as 401 and lands here
      if (!response.ok) {
        setError(data.message);
        return;
      }

      // Save the token (team convention: key "token") and the name for the header
      localStorage.setItem("token", data.token);
      localStorage.setItem("userName", data.user.name);

      // Go to the home page
      navigate("/");
    } catch (err) {
      // The server could not be reached
      setError("Could not reach the server");
    }
  }

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <br />
        <button type="submit">Login</button>
      </form>
      {/* Show the error only when there is one */}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <p>
        No account yet? <Link to="/register">Register</Link>
      </p>
    </div>
  );
}

export default Login;