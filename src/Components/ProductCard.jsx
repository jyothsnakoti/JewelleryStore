import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";

function ProductCard({ product, onAddToCart }) {
  return (
    <Card className="product-card">
      
      
      <Link to={`/product/${product.id}`}>
        <Card.Img
          src={product.thumbnail || product.image}
          alt={product.name}
          style={{ cursor: "pointer" }}
        />
      </Link>

      <Card.Body className="text-center">
        <Card.Title>{product.name}</Card.Title>
        <Card.Text>₹{product.price}</Card.Text>

        <Button onClick={() => onAddToCart(product)}>
          Add to Cart
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
