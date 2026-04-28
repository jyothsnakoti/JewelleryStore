// import { useState, useEffect } from "react";
// import { Table, Button, Spinner, Modal, Form } from "react-bootstrap";
// import axios from "axios";

// function AdminDashboard() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [token, setToken] = useState("");

//   // Modal state
//   const [showModal, setShowModal] = useState(false);
//   const [newProduct, setNewProduct] = useState({
//     title: "", // Backend usually expects "title"
//     price: "",
//     category: "",
//     image: ""
//   });

//   // Get token
//   useEffect(() => {
//     const storedToken = localStorage.getItem("token");
//     if (storedToken) setToken(storedToken);
//   }, []);

//   // Fetch products
//   const fetchProducts = async () => {
//     if (!token) return;
//     setLoading(true);
//     try {
//       const res = await axios.get("http://localhost:5000/api/products", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setProducts(res.data);
//     } catch (err) {
//       console.error("Error fetching products:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, [token]);

//   // Delete product
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this product?")) return;
//     try {
//       await axios.delete(`http://localhost:5000/api/products/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setProducts(products.filter((p) => p._id !== id));
//     } catch (err) {
//       console.error("Error deleting product:", err);
//     }
//   };

//   // Edit product
//   const handleEdit = (id) => {
//     window.location.href = `/admin/edit/${id}`;
//   };

//   // Add new product
//   const handleAddProduct = async () => {
//     // Basic validation
//     if (!newProduct.title || !newProduct.price || !newProduct.category || !newProduct.image) {
//       alert("Please fill all fields");
//       return;
//     }

//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/products",
//         newProduct,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       // Add the new product to state
//       setProducts([...products, res.data]);
//       setShowModal(false);
//       setNewProduct({ title: "", price: "", category: "", image: "" });
//       alert("Product added successfully!");
//     } catch (err) {
//       console.error("Error adding product:", err);
//       alert("Failed to add product. Check console for error.");
//     }
//   };

//   return (
//     <div className="container mt-4">
//       <Button className="mb-3" onClick={() => setShowModal(true)}>
//         Add New Product
//       </Button>

//       {loading ? (
//         <div className="text-center">
//           <Spinner animation="border" />
//         </div>
//       ) : (
//         <Table striped bordered hover>
//           <thead>
//             <tr>
//               <th>#</th>
//               <th>Name</th>
//               <th>Price (₹)</th>
//               <th>Category</th>
//               <th>Image</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//   {products.map((product) => (
//     <tr key={product.id}>
//       <td>{product.id}</td>
//       <td>{product.name}</td>
//       <td>₹{product.price}</td>
//       <td>{product.category}</td>
//       <td>
//         <img
//           src={product.image}
//           alt={product.name}
//           style={{ width: "50px", height: "50px", objectFit: "cover" }}
//         />
//       </td>
//       <td>
//         <Button
//           variant="warning"
//           size="sm"
//           className="me-2"
//           onClick={() => handleEdit(product.id)}
//         >
//           Edit
//         </Button>
//         <Button
//           variant="danger"
//           size="sm"
//           onClick={() => handleDelete(product.id)}
//         >
//           Delete
//         </Button>
//       </td>
//     </tr>
//   ))}
// </tbody>


//         </Table>
//       )}

//       {/* Modal for adding new product */}
//       <Modal show={showModal} onHide={() => setShowModal(false)}>
//         <Modal.Header closeButton>
//           <Modal.Title>Add New Product</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <Form>
//             <Form.Group className="mb-2">
//               <Form.Label>Name</Form.Label>
//               <Form.Control
//                 type="text"
//                 value={newProduct.title} // Send as "title" to backend
//                 onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
//               />
//             </Form.Group>
//             <Form.Group className="mb-2">
//               <Form.Label>Price (₹)</Form.Label>
//               <Form.Control
//                 type="number"
//                 value={newProduct.price}
//                 onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
//               />
//             </Form.Group>
//             <Form.Group className="mb-2">
//               <Form.Label>Category</Form.Label>
//               <Form.Control
//                 type="text"
//                 value={newProduct.category}
//                 onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
//               />
//             </Form.Group>
//             <Form.Group className="mb-2">
//               <Form.Label>Image URL</Form.Label>
//               <Form.Control
//                 type="text"
//                 value={newProduct.image}
//                 onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
//               />
//             </Form.Group>
//           </Form>
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={() => setShowModal(false)}>
//             Cancel
//           </Button>
//           <Button variant="primary" onClick={handleAddProduct}>
//             Add Product
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </div>
//   );
// }
// export default AdminDashboard;


import { useState, useEffect } from "react";
import { Table, Button, Spinner, Modal, Form } from "react-bootstrap";
import api from "./Data/axios"; // ✅ axios instance with token + refresh

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ OLD CODE (token state, can keep for reference)
  const [token, setToken] = useState("");
  useEffect(() => {
    const storedToken = localStorage.getItem("accessToken");
    if (storedToken) setToken(storedToken);
  }, []);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    collection: "",
  });

  const [editProduct, setEditProduct] = useState({
    id: "",
    name: "",
    price: "",
    category: "",
    image: "",
    collection: "",
  });

  // ✅ FETCH PRODUCTS
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get("/api/products"); // no headers needed, interceptor adds token
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ✅ ADD PRODUCT
  const handleAddProduct = async () => {
    if (!newProduct.name || !newProduct.price || !newProduct.category || !newProduct.image) {
      alert("Please fill all fields");
      return;
    }

    try {
      const payload = { ...newProduct, price: Number(newProduct.price), collection: newProduct.collection || "" };
      const res = await api.post("/api/products/add", payload);

      setProducts([...products, res.data]);
      setShowAddModal(false);
      setNewProduct({ name: "", price: "", category: "", image: "", collection: "" });
      alert("Product added successfully!");
    } catch (err) {
      console.error("Error adding product:", err);
      alert("Failed to add product");
    }
  };

  // ✅ EDIT PRODUCT
  const openEditModal = (product) => {
    setEditProduct(product);
    setShowEditModal(true);
  };

  const handleEditProduct = async () => {
    const { id, name, price, category, image, collection } = editProduct;

    if (!name || !price || !category || !image) {
      alert("All fields required");
      return;
    }

    try {
      await api.put(`/api/products/${id}`, { name, price: Number(price), category, image, collection: collection || "" });
      setProducts(products.map(p => (p.id === id ? editProduct : p)));
      setShowEditModal(false);
      alert("Product updated successfully!");
    } catch (err) {
      console.error("Error updating product:", err);
      alert("Failed to update product");
    }
  };

  // ✅ DELETE PRODUCT
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await api.delete(`/api/products/${id}`);
      setProducts(products.filter(p => p.id !== id));
      alert("Product deleted successfully!");
    } catch (err) {
      console.error("Error deleting product:", err);
      alert("Failed to delete product");
    }
  };

  return (
    <div className="container mt-4">
      <Button
        style={{ backgroundColor: "#cf9d45", borderColor: "#b47d1c", color: "white" }}
        onClick={() => setShowAddModal(true)}
      >
        Add New Product
      </Button>

      {loading ? (
        <Spinner animation="border" className="mt-3" />
      ) : (
        <Table striped bordered hover className="mt-3">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Price (₹)</th>
              <th>Category</th>
              <th>Image</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => (
              <tr key={p.id}>
                <td>{i + 1}</td>
                <td>{p.name}</td>
                <td>₹{p.price}</td>
                <td>{p.category}</td>
                <td>
                  <img src={p.image} alt={p.name} style={{ width: 50, height: 50 }} />
                </td>
                <td>
                  <Button
                    style={{ backgroundColor: "#c7b18c", color: "white" }}
                    className="me-2"
                    onClick={() => openEditModal(p)}
                  >
                    Edit
                  </Button>
                  <Button
                    style={{ backgroundColor: "white", borderColor: "#c7b18c", color: "#c7b18c" }}
                    onClick={() => handleDelete(p.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {/* ADD MODAL */}
      <Modal show={showAddModal} onHide={() => setShowAddModal(false)}>
        <Modal.Header closeButton><Modal.Title>Add Product</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form>
            {["name","price","category","image","collection"].map(field => (
              <Form.Group key={field} className="mb-2">
                <Form.Label>{field}</Form.Label>
                <Form.Control
                  type={field === "price" ? "number" : "text"}
                  value={newProduct[field]}
                  onChange={e => setNewProduct({ ...newProduct, [field]: e.target.value })}
                />
              </Form.Group>
            ))}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={() => setShowAddModal(false)}>Cancel</Button>
          <Button onClick={handleAddProduct}>Add</Button>
        </Modal.Footer>
      </Modal>

      {/* EDIT MODAL */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
        <Modal.Header closeButton><Modal.Title>Edit Product</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form>
            {["name","price","category","image","collection"].map(field => (
              <Form.Group key={field} className="mb-2">
                <Form.Label>{field}</Form.Label>
                <Form.Control
                  type={field === "price" ? "number" : "text"}
                  value={editProduct[field]}
                  onChange={e => setEditProduct({ ...editProduct, [field]: e.target.value })}
                />
              </Form.Group>
            ))}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={() => setShowEditModal(false)}>Cancel</Button>
          <Button onClick={handleEditProduct}>Update</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default AdminDashboard;
