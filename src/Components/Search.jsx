import { Container, Form, Row, Col, Card } from "react-bootstrap";
import { Link } from "react-router-dom";

function Search({ searchTerm, setSearchTerm, products }) {
  
  const suggestedProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container className="py-4">
      
      <Form className="mb-4">
        <Form.Control
          type="search"
          placeholder="Search jewellery..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          autoFocus
        />
      </Form>

      <Row>
        {suggestedProducts.length === 0 && (
          <p className="text-center mt-3">No products found </p>
        )}

        {suggestedProducts.map((product) => (
          <Col xs={6} md={3} key={product.id} className="mb-3">
            <Link
              to={`/?productId=${product.id}`}
              style={{ textDecoration: "none" }}
            >
              <Card
                className="border-0"
                style={{
                  height: "260px",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                
                <div
                  style={{
                    height: "180px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  <Card.Img
                    src={product.image}
                    alt={product.name}
                    style={{
                      maxHeight: "100%",
                      maxWidth: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>

                
                <Card.Body
                  style={{
                    padding: "8px",
                    textAlign: "center",
                  }}
                >
                  <small>{product.name}</small>
                </Card.Body>
              </Card>
            </Link>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Search;
