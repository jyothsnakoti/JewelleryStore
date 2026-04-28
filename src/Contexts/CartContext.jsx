// import { createContext, useContext, useEffect, useState } from "react";
// import { LoginContext } from "./LoginContext";

// export const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const { user } = useContext(LoginContext);
//   const [cart, setCart] = useState([]);

//   const token = user?.accessToken || JSON.parse(localStorage.getItem("loggedInUser"))?.accessToken;

//   const fetchCart = async () => {
//     if (!token) {
//       setCart([]);
//       return;
//     }

//     try {
//       const res = await fetch("http://localhost:5000/api/cart", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       if (!res.ok) throw new Error("Failed to fetch cart");
//       const data = await res.json();
//       setCart(data);
//     } catch (err) {
//       console.error("Fetch cart error:", err);
//       setCart([]);
//     }
//   };

//   // ✅ Re-fetch cart whenever the user changes
//   useEffect(() => {
//     fetchCart();
//   }, [user]);

//   const addToCart = async (product) => {
//     if (!token) {
//       alert("Please login first");
//       return;
//     }

//     try {
//       const res = await fetch("http://localhost:5000/api/cart/add", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({ productId: product.id }),
//       });

//       if (!res.ok) {
//         const errData = await res.json();
//         throw new Error(errData.message || "Failed to add to cart");
//       }

//       // ✅ Immediately update cart state
//       setCart((prev) => [...prev, { ...product, quantity: 1 }]);
//     } catch (err) {
//       console.error("Add to cart error:", err);
//     }
//   };

//   const removeFromCart = async (productId) => {
//     if (!token) return;

//     try {
//       const res = await fetch(`http://localhost:5000/api/cart/remove/${productId}`, {
//         method: "DELETE",
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       if (!res.ok) throw new Error("Failed to remove from cart");

//       setCart((prev) => prev.filter((item) => item.id !== Number(productId)));
//     } catch (err) {
//       console.error("Remove from cart error:", err);
//     }
//   };

//   const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

//   return (
//     <CartContext.Provider value={{ cart, cartCount, addToCart, removeFromCart }}>
//       {children}
//     </CartContext.Provider>
//   );
// };

import { createContext, useContext, useEffect, useState } from "react";
import { LoginContext } from "./LoginContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useContext(LoginContext);
  const [cart, setCart] = useState([]);

  // Always get accessToken from current user or localStorage
  const getToken = () => {
    return user?.accessToken || JSON.parse(localStorage.getItem("loggedInUser"))?.accessToken;
  };

  const fetchCart = async () => {
    const token = getToken();
    if (!token) {
      setCart([]);
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/cart", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || "Failed to fetch cart");
      }

      const data = await res.json();
      setCart(data);
    } catch (err) {
      console.error("Fetch cart error:", err);
      setCart([]);
    }
  };

  // Re-fetch cart whenever user logs in/out
  useEffect(() => {
    fetchCart();
  }, [user]);

  const addToCart = async (product) => {
    const token = getToken();
    if (!token) {
      alert("Please login first");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/cart/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId: product.id }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || "Failed to add to cart");
      }

      // Immediately update cart state locally
      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: (item.quantity || 1) + 1 }
              : item
          );
        } else {
          return [...prev, { ...product, quantity: 1 }];
        }
      });
    } catch (err) {
      console.error("Add to cart error:", err);
    }
  };

  const removeFromCart = async (productId) => {
    const token = getToken();
    if (!token) return;

    try {
      const res = await fetch(`http://localhost:5000/api/cart/remove/${productId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || "Failed to remove from cart");
      }

      // Immediately update cart state locally
      setCart((prev) => prev.filter((item) => item.id !== Number(productId)));
    } catch (err) {
      console.error("Remove from cart error:", err);
    }
  };

  // Count of total items in cart
  const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        addToCart,
        removeFromCart,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
