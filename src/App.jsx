// import { useState, useEffect } from "react";
// import { Routes, Route } from "react-router-dom";
// import { Helmet } from "react-helmet";

// import NavBar from "./Components/NavBar";
// import Home from "./Pages/Home";
// import Login from "./Pages/Login";
// import SignUp from "./Pages/SignUp";
// import Cart from "./Pages/Cart";
// import Wishlist from "./Pages/Wishlist";
// import Offers from "./Pages/Offers";
// import ProductDetails from "./Components/ProductDetails";
// import Search from "./Components/Search";
// import NotificationToast from "./Pages/NotificationToast";
// import Footer from "./Components/Footer";
// import ProtectedRoute from "./Components/ProtectedRoute";
// import AdminDashboard from "./Pages/adminDashboard";



// import { LoginProvider } from "./Contexts/LoginContext";
// import { SignupProvider } from "./Contexts/SignupContext";
// import { CartProvider } from "./Contexts/CartContext";
// import { WishlistProvider } from "./Contexts/WishlistContext";

// function App() {
//   const [products, setProducts] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("ALL");
//   const [metalType, setMetalType] = useState("ALL");
//   const [selectedCollection, setSelectedCollection] = useState("ALL");
//   const [priceRange, setPriceRange] = useState(10000);

//   const [showToast, setShowToast] = useState(false);
//   const [toastMsg, setToastMsg] = useState("");
//   const [toastBg, setToastBg] = useState("warning");

//   const [showFilters, setShowFilters] = useState(false);

  
//   useEffect(() => {
//   fetch("http://localhost:5000/products")
//     .then(res => res.json())
//     .then(data => setProducts(data))
//     .catch(err => console.error("Error fetching products:", err));
// }, []);


//   return (
//     <>

       
//             <Helmet>
//               <meta
//                 name="viewport"
//                 content="width=device-width, initial-scale=1.0"
//               />
//               <title>Elegance Shine</title>
//             </Helmet>

//             <NavBar
//               setSearchTerm={setSearchTerm}
//               setToastMsg={setToastMsg}
//               setShowToast={setShowToast}
//               setToastBg={setToastBg}
//             />

//             <main className="main-content">
//               <Routes>
//                 <Route
//                   path="/"
//                   element={
//                     <Home
//                       products={products}
//                       selectedCategory={selectedCategory}
//                       setSelectedCategory={setSelectedCategory}
//                       metalType={metalType}
//                       setMetalType={setMetalType}
//                       selectedCollection={selectedCollection}
//                       setSelectedCollection={setSelectedCollection}
//                       priceRange={priceRange}
//                       setPriceRange={setPriceRange}
//                       searchTerm={searchTerm}
//                       showFilters={showFilters}
//                       setShowFilters={setShowFilters}
//                       setShowToast={setShowToast}
//                       setToastMsg={setToastMsg}
//                       setToastBg={setToastBg}
//                     />
//                   }
//                 />

//                 <Route path="/offers" element={<Offers />} />

//                 <Route
//                   path="/cart"
//                   element={
//                     <ProtectedRoute>
//                       <Cart />
//                     </ProtectedRoute>
//                   }
//                 />

//                 <Route
//                   path="/wishlist"
//                   element={
//                     <ProtectedRoute>
//                       <Wishlist />
//                     </ProtectedRoute>
//                   }
//                 />

//                 <Route
//                   path="/product/:id"
//                   element={<ProductDetails products={products} />}
//                 />

//                 <Route
//                   path="/login"
//                   element={
//                     <Login
//                       setToastMsg={setToastMsg}
//                       setShowToast={setShowToast}
//                       setToastBg={setToastBg}
//                     />
//                   }
//                 />

//                 <Route
//                   path="/signup"
//                   element={
//                     <SignUp
//                       setToastMsg={setToastMsg}
//                       setShowToast={setShowToast}
//                       setToastBg={setToastBg}
//                     />
//                   }
//                 />

//                 <Route
//                   path="/search"
//                   element={
//                     <Search
//                       searchTerm={searchTerm}
//                       setSearchTerm={setSearchTerm}
//                       products={products}
//                     />
//                   }
//                 />
//                  <Route
//                   path="/admin/dashboard"
//                   element={
//                       <ProtectedRoute>
//                         <AdminDashboard />
//                       </ProtectedRoute>
//                     }
//                   />
//               </Routes>
//             </main>

//             <Footer />

//             <NotificationToast
//               show={showToast}
//               message={toastMsg}
//               bg={toastBg}
//               onClose={() => setShowToast(false)}
//             />
//             </>
         
//   );
// }

// export default App;
// import { useState, useEffect } from "react";
// import { Routes, Route } from "react-router-dom";
// import { Helmet } from "react-helmet";

// import NavBar from "./Components/NavBar";
// import Home from "./Pages/Home";
// import Login from "./Pages/Login";
// import SignUp from "./Pages/SignUp";
// import Cart from "./Pages/Cart";
// import Wishlist from "./Pages/Wishlist";
// import Offers from "./Pages/Offers";
// import ProductDetails from "./Components/ProductDetails";
// import Search from "./Components/Search";
// import NotificationToast from "./Pages/NotificationToast";
// import Footer from "./Components/Footer";
// import ProtectedRoute from "./Components/ProtectedRoute";
// import AdminDashboard from "./Pages/adminDashboard";

// import { LoginProvider } from "./Contexts/LoginContext";
// import { SignupProvider } from "./Contexts/SignupContext";
// import { CartProvider } from "./Contexts/CartContext";
// import { WishlistProvider } from "./Contexts/WishlistContext";
// import api from "./Pages/Data/axios"; // ✅ correct import

// function App() {
//   const [products, setProducts] = useState([]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("ALL");
//   const [metalType, setMetalType] = useState("ALL");
//   const [selectedCollection, setSelectedCollection] = useState("ALL");
//   const [priceRange, setPriceRange] = useState(10000);

//   const [showToast, setShowToast] = useState(false);
//   const [toastMsg, setToastMsg] = useState("");
//   const [toastBg, setToastBg] = useState("warning");

//   const [showFilters, setShowFilters] = useState(false);

//   // ✅ fetch products using axios
//   useEffect(() => {
//     api.get("/api/products")
//       .then(res => setProducts(res.data))
//       .catch(err => console.error("Error fetching products:", err));
//   }, []);

//   return (
//     <LoginProvider>
//       <SignupProvider>
//         <CartProvider>
//           <WishlistProvider>
//             <>
//               <Helmet>
//                 <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//                 <title>Elegance Shine</title>
//               </Helmet>

//               <NavBar
//                 setSearchTerm={setSearchTerm}
//                 setToastMsg={setToastMsg}
//                 setShowToast={setShowToast}
//                 setToastBg={setToastBg}
//               />

//               <main className="main-content">
//                 <Routes>
//                   <Route
//                     path="/"
//                     element={
//                       <Home
//                         products={products}
//                         selectedCategory={selectedCategory}
//                         setSelectedCategory={setSelectedCategory}
//                         metalType={metalType}
//                         setMetalType={setMetalType}
//                         selectedCollection={selectedCollection}
//                         setSelectedCollection={setSelectedCollection}
//                         priceRange={priceRange}
//                         setPriceRange={setPriceRange}
//                         searchTerm={searchTerm}
//                         showFilters={showFilters}
//                         setShowFilters={setShowFilters}
//                         setShowToast={setShowToast}
//                         setToastMsg={setToastMsg}
//                         setToastBg={setToastBg}
//                       />
//                     }
//                   />
//                   <Route path="/offers" element={<Offers />} />
//                   <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
//                   <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
//                   <Route path="/product/:id" element={<ProductDetails products={products} />} />
//                   <Route path="/login" element={<Login setToastMsg={setToastMsg} setShowToast={setShowToast} setToastBg={setToastBg} />} />
//                   <Route path="/signup" element={<SignUp setToastMsg={setToastMsg} setShowToast={setShowToast} setToastBg={setToastBg} />} />
//                   <Route path="/search" element={<Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} products={products} />} />
//                   <Route path="/admin/dashboard" element={<ProtectedRoute adminOnly={true}><AdminDashboard /></ProtectedRoute>} />
//                 </Routes>
//               </main>

//               <Footer />

//               <NotificationToast
//                 show={showToast}
//                 message={toastMsg}
//                 bg={toastBg}
//                 onClose={() => setShowToast(false)}
//               />
//             </>
//           </WishlistProvider>
//         </CartProvider>
//       </SignupProvider>
//     </LoginProvider>
//   );
// }

// export default App;

import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { Helmet } from "react-helmet";

import NavBar from "./Components/NavBar";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import SignUp from "./Pages/SignUp";
import Cart from "./Pages/Cart";
import Wishlist from "./Pages/Wishlist";
import Offers from "./Pages/Offers";
import ProductDetails from "./Components/ProductDetails";
import Search from "./Components/Search";
import NotificationToast from "./Pages/NotificationToast";
import Footer from "./Components/Footer";
import ProtectedRoute from "./Components/ProtectedRoute";
import AdminDashboard from "./Pages/adminDashboard";

import { LoginProvider } from "./Contexts/LoginContext";
import { SignupProvider } from "./Contexts/SignupContext";
import { CartProvider } from "./Contexts/CartContext";
import { WishlistProvider } from "./Contexts/WishlistContext";
import api from "./Pages/Data/axios";

function App() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [metalType, setMetalType] = useState("ALL");
  const [selectedCollection, setSelectedCollection] = useState("ALL");
  const [priceRange, setPriceRange] = useState(10000);

  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [toastBg, setToastBg] = useState("warning");

  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    api.get("/api/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error("Error fetching products:", err));
  }, []);

  return (
    <LoginProvider>
      <SignupProvider>
        <CartProvider>
          <WishlistProvider>
            <>
              <Helmet>
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <title>Elegance Shine</title>
              </Helmet>

              <NavBar
                setSearchTerm={setSearchTerm}
                setToastMsg={setToastMsg}
                setShowToast={setShowToast}
                setToastBg={setToastBg}
              />

              <main className="main-content">
                <Routes>
                  <Route
                    path="/"
                    element={
                      <Home
                        products={products}
                        selectedCategory={selectedCategory}
                        setSelectedCategory={setSelectedCategory}
                        metalType={metalType}
                        setMetalType={setMetalType}
                        selectedCollection={selectedCollection}
                        setSelectedCollection={setSelectedCollection}
                        priceRange={priceRange}
                        setPriceRange={setPriceRange}
                        searchTerm={searchTerm}
                        showFilters={showFilters}
                        setShowFilters={setShowFilters}
                        setShowToast={setShowToast}
                        setToastMsg={setToastMsg}
                        setToastBg={setToastBg}
                      />
                    }
                  />
                  <Route path="/offers" element={<Offers />} />
                  <Route path="/cart" element={<ProtectedRoute role="customer"><Cart /></ProtectedRoute>} />
                  <Route path="/wishlist" element={<ProtectedRoute role="customer"><Wishlist /></ProtectedRoute>} />
                  <Route path="/product/:id" element={<ProductDetails products={products} />} />
                  <Route path="/login" element={<Login setToastMsg={setToastMsg} setShowToast={setShowToast} setToastBg={setToastBg} />} />
                  <Route path="/signup" element={<SignUp setToastMsg={setToastMsg} setShowToast={setShowToast} setToastBg={setToastBg} />} />
                  <Route path="/search" element={<Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} products={products} />} />
                  <Route path="/admin/dashboard" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
                </Routes>
              </main>

              <Footer />

              <NotificationToast
                show={showToast}
                message={toastMsg}
                bg={toastBg}
                onClose={() => setShowToast(false)}
              />
            </>
          </WishlistProvider>
        </CartProvider>
      </SignupProvider>
    </LoginProvider>
  );
}

export default App;

