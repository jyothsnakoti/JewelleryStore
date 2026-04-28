import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import { LoginProvider } from "./Contexts/LoginContext";
import { SignupProvider } from "./Contexts/SignupContext";
import { CartProvider } from "./Contexts/CartContext";
import { WishlistProvider } from "./Contexts/WishlistContext";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <LoginProvider>
      <SignupProvider>
        <WishlistProvider>
          <CartProvider>
            <App />
          </CartProvider>
        </WishlistProvider>
      </SignupProvider>
    </LoginProvider>
  </BrowserRouter>
);
