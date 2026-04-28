import { useContext } from "react";
import { Container, Card, Button } from "react-bootstrap";
import { CartContext } from "../Contexts/CartContext";

function Cart() {
  const { cart, addToCart, removeFromCart } = useContext(CartContext);

  return (
    <Container className="page">
      <h1 className="title text-center mb-4">🛒 My Cart</h1>

      {cart.length === 0 ? (
        <p className="text-center">Your cart is empty</p>
      ) : (
        <div className="cart-grid">
          {cart.map((item, index) => {
            // Use unique key: cartId > product_id > index
            const key = item.cartId ? item.cartId.toString() : item.product_id ? `p${item.product_id}` : `i${index}`;
            const removeId = item.cartId || item.product_id;
            const addId = item.product_id;

            return (
              <Card key={key} className="cart-card text-center mb-3">
                <Card.Img
                  variant="top"
                  src={item.image}
                  alt={item.name}
                  className="cart-image mx-auto"
                  style={{ width: "150px", height: "150px", objectFit: "cover" }}
                />
                <Card.Body>
                  <Card.Title>{item.name}</Card.Title>
                  <Card.Text className="price">₹{item.price}</Card.Text>

                  <div className="cart-qty d-flex justify-content-center align-items-center mb-2">
                    <Button
                      size="sm"
                      variant="outline-dark"
                      onClick={() => removeFromCart(removeId)}
                    >
                      −
                    </Button>

                    <span className="qty mx-2">{item.quantity}</span>

                    <Button
                      size="sm"
                      variant="outline-dark"
                      onClick={() => addToCart({ id: addId })}
                    >
                      +
                    </Button>
                  </div>

                  <p className="total">Total: ₹{item.price * item.quantity}</p>
                </Card.Body>
              </Card>
            );
          })}
        </div>
      )}
    </Container>
  );
}

export default Cart;
