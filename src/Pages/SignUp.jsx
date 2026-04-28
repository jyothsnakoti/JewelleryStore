import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { LoginContext } from "../Contexts/LoginContext";

function SignUp({ setToastMsg, setShowToast, setToastBg }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useContext(LoginContext);
  const navigate = useNavigate();

  const handleSignup = async () => {
    if (!name || !email || !password) {
      setToastMsg("Please fill all fields");
      setToastBg("danger");
      setShowToast(true);
      return;
    }

    try {
      // 🔹 STEP 1: SIGNUP
      const signupRes = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const signupMsg = await signupRes.text();

      if (!signupRes.ok) {
        setToastMsg(signupMsg);
        setToastBg("danger");
        setShowToast(true);
        return;
      }

      // 🔹 STEP 2: AUTO LOGIN
      const loginRes = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const loginData = await loginRes.json();

      if (!loginRes.ok) {
        setToastMsg("Signup succeeded, but login failed");
        setToastBg("danger");
        setShowToast(true);
        return;
      }

      // 🔹 STEP 3: SAVE USER WITH userId
      login({
        userId: loginData.userId,
        name: loginData.name,
        email,
      });

      setToastMsg("Signup successful 🎉");
      setToastBg("success");
      setShowToast(true);

      navigate("/");
    } catch (err) {
      console.error(err);
      setToastMsg("Server error");
      setToastBg("danger");
      setShowToast(true);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Sign Up</h2>

        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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

        <button className="auth-btn" onClick={handleSignup}>
          Register
        </button>

        <div className="auth-footer">
          <p>
            Already have an account?{" "}
            <span
              style={{ cursor: "pointer", color: "blue" }}
              onClick={() => navigate("/login")}
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
