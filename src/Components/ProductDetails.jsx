import { useContext } from "react";
import { WishlistContext } from "../Contexts/WishlistContext";
import { CartContext } from "../Contexts/CartContext";
import { useParams } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";

function ProductDetails({ products, setShowToast, setToastMsg, setToastBg }) {
  const { id } = useParams();

  const { wishlist, addToWishlist, removeFromWishlist } = useContext(WishlistContext);
  const { cart, addToCart, removeFromCart } = useContext(CartContext);

  if (!products || products.length === 0) {
    return <p style={{ textAlign: "center" }}>Loading product...</p>;
  }

  const product = products.find((p) => String(p.id) === String(id));

  if (!product) {
    return <p style={{ textAlign: "center" }}>Product not found</p>;
  }

  const isWishlisted = wishlist.some((item) => item.id === product.id);
  const cartItem = cart.find((item) => item.id === product.id);

  const showToastMessage = (msg, type = "success") => {
    setToastMsg(msg);
    setToastBg(type); 
    setShowToast(true);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
        gap: "2.5rem",
        padding: "2rem",
      }}
    >
      
      <div>
        <img
          src={product.thumbnail || product.image}
          alt={product.name || product.title}
          style={{
            maxWidth: "450px",
            width: "100%",
            borderRadius: "8px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
            cursor: "pointer",
          }}
        />
      </div>

      
      <div>
        <h1>{product.name || product.title}</h1>

        <p><strong>Category:</strong> {product.category}</p>
        <p><strong>Metal Type:</strong> {product.metalType || "N/A"}</p>
        <p><strong>Collection:</strong> {product.collection || "N/A"}</p>

        <p style={{ fontSize: "18px", fontWeight: "600" }}>
          ₹{product.price}
        </p>

        
        <div style={{ display: "flex", gap: "10px", marginTop: "20px", alignItems: "center" }}>

      
          {!cartItem ? (
            <button
              onClick={() => {
                addToCart(product);
                showToastMessage(`${product.name} added to cart`, "success");
              }}
              style={{
                padding: "8px 18px",
                backgroundColor: "#c9a24d", 
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                fontSize: "14px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <button
                onClick={() => {
                  removeFromCart(product.id);
                  showToastMessage(`${product.name} removed from cart`, "warning");
                }}
                style={{
                  padding: "6px 12px",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  cursor: "pointer",
                  backgroundColor: "#fff",
                }}
              >−</button>
              <span>{cartItem.quantity}</span>
              <button
                onClick={() => {
                  addToCart(product);
                  showToastMessage(`${product.name} quantity increased`, "success");
                }}
                style={{
                  padding: "6px 12px",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  cursor: "pointer",
                  backgroundColor: "#fff",
                }}
              >+</button>
            </div>
          )}

          
          <div
            onClick={() => {
              if (isWishlisted) {
                removeFromWishlist(product.id);
                showToastMessage(`${product.name} removed from wishlist`, "danger");
              } else {
                addToWishlist(product);
                showToastMessage(`${product.name} added to wishlist`, "primary");
              }
            }}
            style={{
              width: "42px",
              height: "42px",
              border: "1px solid #ff5a5a",
              borderRadius: "6px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              backgroundColor: "#fff",
            }}
          >
            {isWishlisted ? <FaHeart color="red" /> : <FaRegHeart color="red" />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
