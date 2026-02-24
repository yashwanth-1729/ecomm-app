import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";   // <-- import Link
import Header from "./Header";
import Footer from "./Footer";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (username === "yashwanth" && password === "yash1729") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("username", username);
      navigate("/products");
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <>
      <Header />
      <div style={{ textAlign: "center", padding: "120px" }}>
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button onClick={handleLogin}>Login</button>

        <p style={{ marginTop: "20px" }}>
          Don’t have an account?{" "}
          <Link to="/signup" style={{ color: "#034f46", fontWeight: "bold" }}>
            Sign up here
          </Link>
        </p>
      </div>
      <Footer />
    </>
  );
}

export default Login;