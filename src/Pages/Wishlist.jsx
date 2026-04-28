import { useContext } from "react";
import { Container, Card, Button } from "react-bootstrap";
import { FaHeart } from "react-icons/fa";
import { WishlistContext } from "../Contexts/WishlistContext";
import { CartContext } from "../Contexts/CartContext"; // ✅ Import CartContext

function Wishlist() {
  const { wishlist, removeFromWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext); // ✅ Get addToCart from CartContext

  return (
    <Container className="page">
      <h1 className="title text-center mb-4">❤️ My Wishlist</h1>

      {wishlist.length === 0 ? (
        <p className="text-center">Your wishlist is empty</p>
      ) : (
        <div className="cart-grid">
          {wishlist.map((item) => (
            <Card key={item.id} className="cart-card">
              <div className="cart-image-wrapper">
                <img src={item.image} alt={item.name} className="cart-image" />
              </div>

              <Card.Body className="text-center">
                <Card.Title>{item.name}</Card.Title>
                <Card.Text>₹{item.price}</Card.Text>

                <div className="d-flex justify-content-center gap-2">
                  <Button
                    className="add-to-cart-btn"
                    onClick={() => addToCart({ id: item.id, ...item })} // ✅ pass full product object
                  >
                    Add to Cart
                  </Button>

                  <Button
                    variant="outline-danger"
                    onClick={() => removeFromWishlist(item.id)}
                  >
                    <FaHeart />
                  </Button>
                </div>
              </Card.Body>
            </Card>
          ))}
        </div>
      )}
    </Container>
  );
}

export default Wishlist;
