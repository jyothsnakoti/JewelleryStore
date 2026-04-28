import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { LoginContext } from "../Contexts/LoginContext";

function Login({ setToastMsg, setShowToast, setToastBg }) {
  const { login } = useContext(LoginContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false); // optional loading state

  const handleLogin = async () => {
    if (!email || !password) {
      setToastMsg("Please enter email and password");
      setToastBg("danger");
      setShowToast(true);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        // Server returned an error
        setToastMsg(data.message || "Login failed");
        setToastBg("danger");
        setShowToast(true);
        setLoading(false);
        return;
      }

      // ✅ Store tokens in localStorage (must match axios instance keys)
      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);

      // ✅ Store user in context
      login(data.user, data.accessToken);

      // ✅ Show success toast
      setToastMsg(
        data.user.role === "admin"
          ? "Welcome Admin 👑"
          : "Welcome back! Login successful 🎉"
      );
      setToastBg("success");
      setShowToast(true);

      // ✅ Redirect based on role
      if (data.user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/");
      }

    } catch (err) {
      console.error("Login error:", err);
      setToastMsg("Server error. Please try again.");
      setToastBg("danger");
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="auth-btn"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </div>
    </div>
  );
}

export default Login;

// import { useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import { LoginContext } from "../Contexts/LoginContext";
// import api from "./Data/axios";

// function Login({ setToastMsg, setShowToast, setToastBg }) {
//   const { login } = useContext(LoginContext);
//   const navigate = useNavigate();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await api.post("/login", { email, password });
//       login(res.data.user, res.data.accessToken);

//       // Redirect based on role
//       if (res.data.user.role === "admin") navigate("/admin/dashboard");
//       else navigate("/");

//       setToastMsg("Login successful ✅");
//       setToastBg("success");
//       setShowToast(true);
//     } catch (err) {
//       console.error(err);
//       setToastMsg(err.response?.data?.message || "Login failed ❌");
//       setToastBg("danger");
//       setShowToast(true);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
//       <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
//       <button type="submit">Login</button>
//     </form>
//   );
// }

// export default Login;
