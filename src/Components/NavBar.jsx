import { useState, useContext } from "react";
import { Navbar, Nav, Container, Button, Badge, Form, Dropdown } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaUserCircle, FaHome, FaSearch, FaShoppingCart, FaBars } from "react-icons/fa";
import Filters from "../Components/Filters";
import { WishlistContext } from "../Contexts/WishlistContext";
import { CartContext } from "../Contexts/CartContext";
import { LoginContext } from "../Contexts/LoginContext";
import { SignupContext } from "../Contexts/SignupContext";

function NavBar({ setSearchTerm, setToastMsg, setShowToast, setToastBg }) {
  const navigate = useNavigate();
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const { wishlistCount } = useContext(WishlistContext);
  const { cartCount } = useContext(CartContext);
  const { user, logout } = useContext(LoginContext);
  const { signupUser, setSignupUser } = useContext(SignupContext);

  const currentUser = user || signupUser; 



  const isAdmin = currentUser?.role === "admin";
  const isCustomer = currentUser && currentUser?.role !== "admin";

  const displayName = isAdmin ? "Admin" : currentUser?.name;

  const handleLogout = () => {
    if (setToastMsg) {
      setToastMsg("Logged out successfully");
      setToastBg("danger");
      setShowToast(true);
    }

    setTimeout(() => {
      logout?.();
      if (signupUser) setSignupUser(null);
      localStorage.removeItem("loggedInUser"); 
      navigate("/");
    }, 300);
  };

  return (
    <>
    
      <Navbar bg="dark" variant="dark" className="d-none d-lg-flex">
        <Container fluid className="align-items-center justify-content-between">
          <Nav className="d-flex gap-3">
            <Nav.Link onClick={() => navigate("/")}>Home</Nav.Link>
            <Nav.Link onClick={() => navigate("/offers")}>Offers</Nav.Link>

            
            {isAdmin && (
              <Nav.Link onClick={() => navigate("/admin/dashboard")}>
                Admin Dashboard
              </Nav.Link>
            )}
          </Nav>

          <Navbar.Brand
            onClick={() => navigate("/")}
            className="mx-4"
            style={{ fontFamily: "cursive", whiteSpace: "nowrap", cursor: "pointer" }}
          >
            𝓔𝓵𝓮𝓰𝓪𝓷𝓬𝓮 𝓢𝓱𝓲𝓷𝓮
          </Navbar.Brand>

          <div className="d-flex align-items-center gap-3">
            <Form>
              <Form.Control
                type="search"
                placeholder="Search..."
                style={{ width: "200px" }}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Form>

            <Nav className="d-flex gap-3">
              
              {isCustomer && (
                <>
                  <Nav.Link onClick={() => navigate("/cart")}>
                    <FaShoppingCart className="me-1" />
                    <Badge bg="warning">{cartCount}</Badge>
                  </Nav.Link>

                  <Nav.Link onClick={() => navigate("/wishlist")}>
                    <FaHeart className="me-1" />
                    <Badge bg="warning">{wishlistCount}</Badge>
                  </Nav.Link>
                </>
              )}
            </Nav>

            {!currentUser ? (
              <>
                <Button size="sm" variant="outline-light" onClick={() => navigate("/login")}>Login</Button>
                <Button size="sm" variant="warning" onClick={() => navigate("/signup")}>Signup</Button>
              </>
            ) : (
              <Dropdown align="end">
                <Dropdown.Toggle variant="outline-light">
                  <FaUserCircle size={22} />
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.ItemText>
                    <strong>{displayName}</strong>
                    <br />
                    <small className="text-muted">{currentUser.email}</small>
                  </Dropdown.ItemText>

          
                  {isAdmin && (
                    <>
                      <Dropdown.Divider />
                      <Dropdown.Item onClick={() => navigate("/admin/dashboard")}>
                        Admin Panel
                      </Dropdown.Item>
                    </>
                  )}

                  <Dropdown.Divider />
                  <Dropdown.Item className="text-danger" onClick={handleLogout}>
                    Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            )}
          </div>
        </Container>
      </Navbar>

   
      <Navbar bg="dark" variant="dark" className="d-lg-none">
        <Container fluid className="d-flex align-items-center justify-content-between">
          <Button variant="outline-light" size="sm" onClick={() => setShowMobileFilters(!showMobileFilters)}>
            <FaBars />
          </Button>

          <Navbar.Brand onClick={() => navigate("/")} style={{ fontFamily: "cursive", cursor: "pointer" }}>
            𝓔𝓵𝓮𝓰𝓪𝓷𝓬𝓮 𝓢𝓱𝓲𝓷𝓮
          </Navbar.Brand>

          {!currentUser ? (
            <div className="d-flex gap-2">
              <Button size="sm" variant="outline-light" onClick={() => navigate("/login")}>Login</Button>
              <Button size="sm" variant="outline-warning" onClick={() => navigate("/signup")}>Sign Up</Button>
            </div>
          ) : (
            <Dropdown align="end">
              <Dropdown.Toggle variant="outline-light">
                <FaUserCircle size={22} />
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.ItemText>
                  <strong>{displayName}</strong>
                  <br />
                  <small className="text-muted">{currentUser.email}</small>
                </Dropdown.ItemText>

                {isAdmin && (
                  <>
                    <Dropdown.Divider />
                    <Dropdown.Item onClick={() => navigate("/admin/dashboard")}>
                      Admin Panel
                    </Dropdown.Item>
                  </>
                )}

                <Dropdown.Divider />
                <Dropdown.Item className="text-danger" onClick={handleLogout}>
                  Logout
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          )}
        </Container>
      </Navbar>

      
      {showMobileFilters && (
        <div
          className="d-lg-none"
          style={{
            position: "fixed",
            bottom: "0",
            left: 0,
            width: "100%",
            backgroundColor: "#111",
            color: "#fff",
            zIndex: 1060,
            padding: "10px 0",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            boxShadow: "0 -2px 8px rgba(0,0,0,0.5)"
          }}
        >
          <Filters isMobile onClose={() => setShowMobileFilters(false)} />
        </div>
      )}

   
      {isCustomer && (
        <div className="mobile-bottom-nav d-lg-none">
          <div onClick={() => navigate("/")} className="nav-item"><FaHome /><span>Home</span></div>
          <div onClick={() => navigate("/search")} className="nav-item"><FaSearch /><span>Search</span></div>
          <div onClick={() => navigate("/cart")} className="nav-item position-relative">
            <FaShoppingCart />
            {cartCount > 0 && <Badge bg="danger" pill>{cartCount}</Badge>}
            <span>Cart</span>
          </div>
          <div onClick={() => navigate("/wishlist")} className="nav-item position-relative">
            <FaHeart />
            {wishlistCount > 0 && <Badge bg="danger" pill>{wishlistCount}</Badge>}
            <span>Wishlist</span>
          </div>
        </div>
      )}
    </>
  );
}

export default NavBar;
