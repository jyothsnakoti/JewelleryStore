import { useState, useContext } from "react";
import { Container, Card, Button } from "react-bootstrap";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import Filters from "../Components/Filters";
import { WishlistContext } from "../Contexts/WishlistContext";
import { CartContext } from "../Contexts/CartContext";
import { LoginContext } from "../Contexts/LoginContext";
import { SignupContext } from "../Contexts/SignupContext";

function Home({
  products,
  selectedCategory,
  setSelectedCategory,
  metalType,
  setMetalType,
  selectedCollection,
  setSelectedCollection,
  priceRange,
  setPriceRange,
  searchTerm,
  setShowToast,
  setToastMsg,
  setToastBg,
}) {
  const navigate = useNavigate();
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  
  const { wishlist, addToWishlist, removeFromWishlist } =
    useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);
  const { user } = useContext(LoginContext);
  const { signupUser } = useContext(SignupContext);

  const currentUser = user || signupUser;

  
  const isWishlisted = (id) =>
    wishlist.some((item) => item.id === id);

  
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "ALL" ||
      product.category.toUpperCase() ===
        selectedCategory.toUpperCase();

    const matchesMetal =
      metalType === "ALL" ||
      product.metalType.toUpperCase() ===
        metalType.toUpperCase();

    const matchesCollection =
      selectedCollection === "ALL" ||
      product.collection.toUpperCase() ===
        selectedCollection.toUpperCase();

    const matchesPrice = product.price <= priceRange;

    const matchesSearch =
      !searchTerm ||
      product.name.toLowerCase().includes(searchTerm.toLowerCase());

    return (
      matchesCategory &&
      matchesMetal &&
      matchesCollection &&
      matchesPrice &&
      matchesSearch
    );
  });

  const clearFilters = () => {
    setSelectedCategory("ALL");
    setMetalType("ALL");
    setSelectedCollection("ALL");
    setPriceRange(10000);
  };

  
  const showToastMessage = (msg, type = "success") => {
    setToastMsg(msg);
    setToastBg(type);
    setShowToast(true);
  };

  return (
    <Container fluid>
      <div className="shop-layout d-flex">

        
        {currentUser && (
          <aside className="filters-section me-4 d-none d-lg-block">
            <Filters
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              metalType={metalType}
              setMetalType={setMetalType}
              selectedCollection={selectedCollection}
              setSelectedCollection={setSelectedCollection}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              clearFilters={clearFilters}
            />
          </aside>
        )}

        
        <div className="products-section flex-grow-1">

          
          <div className="text-center mb-4">
            {["ALL", "GOLD", "SILVER", "PEARL"].map((cat) => (
              <Button
                key={cat}
                className="me-2 mb-2"
                variant={
                  selectedCategory === cat
                    ? "dark"
                    : "outline-dark"
                }
                onClick={() => {
                  setSelectedCategory(cat);
                  if (cat === "ALL") {
                    setMetalType("ALL");
                    setSelectedCollection("ALL");
                  }
                }}
              >
                {cat}
              </Button>
            ))}
          </div>

          
          <div className="products-grid">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <Card
                  key={product.id}
                  className="cart-card position-relative"
                >
                  
                  <div
                    className="wishlist-icon"
                    onClick={() => {
                      if (!currentUser) {
                        showToastMessage(
                          "Please login first",
                          "danger"
                        );
                        return;
                      }

                      if (isWishlisted(product.id)) {
                        removeFromWishlist(product.id);
                        showToastMessage(
                          `${product.name} removed from wishlist`,
                          "danger"
                        );
                      } else {
                        addToWishlist(product);
                        showToastMessage(
                          `${product.name} added to wishlist`,
                          "danger"
                        );
                      }
                    }}
                  >
                    {isWishlisted(product.id) ? (
                      <FaHeart color="red" size={20} />
                    ) : (
                      <FaRegHeart size={20} />
                    )}
                  </div>

                  
                  <img
                    src={product.image}
                    alt={product.name}
                    className="cart-image"
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      if (!currentUser) return;
                      navigate(`/product/${product.id}`);
                    }}
                  />

                
                  <Card.Body className="text-center">
                    <Card.Title>{product.name}</Card.Title>
                    <Card.Text>₹{product.price}</Card.Text>

                    <Button
                      className="add-to-cart-btn"
                      onClick={() => {
                        if (!currentUser) {
                          showToastMessage("Please login first", "danger");
                          return;
                        }

                        // Pass the correct product object with id for CartContext
                        addToCart({ id: product.id, ...product }); 

                        // Show success toast
                        showToastMessage(`${product.name} added to cart`, "success");
                      }}
                    >
                      Add to Cart
                    </Button>


                  </Card.Body>
                </Card>
              ))
            ) : (
              <h5 className="text-center">
                No products found
              </h5>
            )}
          </div>
        </div>
      </div>
    </Container>
  );
}

export default Home;
