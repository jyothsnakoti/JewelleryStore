import { createContext, useContext, useEffect, useState } from "react";
import { LoginContext } from "./LoginContext";

export const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user } = useContext(LoginContext);
  const [wishlist, setWishlist] = useState([]);

  const token = user?.accessToken || JSON.parse(localStorage.getItem("loggedInUser"))?.accessToken;

  const fetchWishlist = async () => {
    if (!token) {
      setWishlist([]);
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/wishlist", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Failed to fetch wishlist");

      const data = await res.json();
      setWishlist(data);
    } catch (err) {
      console.error("Wishlist fetch error:", err);
      setWishlist([]);
    }
  };

  // ✅ Re-fetch wishlist whenever the user changes
  useEffect(() => {
    fetchWishlist();
  }, [user]);

  const addToWishlist = async (product) => {
    if (!token) return;

    try {
      const res = await fetch("http://localhost:5000/api/wishlist/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId: product.id }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Failed to add to wishlist");
      }

      // ✅ Immediately update wishlist state
      setWishlist((prev) => [...prev, product]);
    } catch (err) {
      console.error(err);
    }
  };

  const removeFromWishlist = async (productId) => {
    if (!token) return;

    try {
      const res = await fetch(`http://localhost:5000/api/wishlist/remove/${productId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Failed to remove from wishlist");

      setWishlist((prev) => prev.filter((item) => item.id !== Number(productId)));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        wishlistCount: wishlist.length,
        addToWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};
