// import { createContext, useEffect, useState } from "react";

// export const LoginContext = createContext();

// export const LoginProvider = ({ children }) => {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const savedUser = localStorage.getItem("loggedInUser");
//     if (savedUser) setUser(JSON.parse(savedUser));
//   }, []);

//   const login = (userData, accessToken) => {
//   const fullUser = { ...userData, accessToken }; // must be accessToken
//   setUser(fullUser);
//   localStorage.setItem("loggedInUser", JSON.stringify(fullUser));
// };


//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem("loggedInUser");
//     localStorage.removeItem("accessToken");
//   };

//   return (
//     <LoginContext.Provider value={{ user, login, logout }}>
//       {children}
//     </LoginContext.Provider>
//   );
// };

import { createContext, useEffect, useState } from "react";

export const LoginContext = createContext();

export const LoginProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load user from localStorage on app load
  useEffect(() => {
    const savedUser = localStorage.getItem("loggedInUser");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  // Login function
  const login = (userData, accessToken, refreshToken) => {
    const fullUser = { ...userData, accessToken, refreshToken }; // include role
    setUser(fullUser);
    localStorage.setItem("loggedInUser", JSON.stringify(fullUser));
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("loggedInUser");
  };

  return (
    <LoginContext.Provider value={{ user, login, logout }}>
      {children}
    </LoginContext.Provider>
  );
};

