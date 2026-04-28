import { createContext, useState, useContext } from "react";
import { LoginContext } from "./LoginContext";

export const SignupContext = createContext();

export const SignupProvider = ({ children }) => {
  const [signupUser, setSignupUser] = useState(null);
  const { login } = useContext(LoginContext); // auto-login after signup

  const signup = async (userData) => {
    try {
      const res = await fetch("http://localhost:5000/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Signup failed");

      // Store user in SignupContext
      setSignupUser(data);

      // ✅ Auto-login: store token in LoginContext
      login(data, data.token);

      return data;
    } catch (err) {
      console.error("Signup error:", err);
      throw err;
    }
  };

  return (
    <SignupContext.Provider value={{ signupUser, signup }}>
      {children}
    </SignupContext.Provider>
  );
};
