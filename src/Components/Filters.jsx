import { Card, Form, Button } from "react-bootstrap";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { useState } from "react";

function Filters({
  categories = ["ALL", "GOLD", "SILVER", "PEARL"],
  metals = ["ALL", "BANGLES","CHAINS","LOCKETS","RINGS"],
  collections = ["ALL", "FESTIVAL COLLECTION", "CLASSIC COLLECTION"],
  selectedCategory,
  setSelectedCategory,
  metalType,
  setMetalType,
  selectedCollection,
  setSelectedCollection,
  priceRange,
  setPriceRange,
  clearFilters,
  isMobile = false,
  onClose
}) {
  const [openSection, setOpenSection] = useState({
    category: true,
    metal: true,
    collection: true,
    price: false,
  });

  const toggleSection = (section) => {
    setOpenSection((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setMetalType("ALL"); 
    setSelectedCollection("ALL");
  };

  const handleMetalChange = (metal) => {
    setMetalType(metal);
  };

  const handleCollectionChange = (collection) => {
    setSelectedCollection(collection);
  };

  const handlePriceChange = (e) => {
    setPriceRange(Number(e.target.value));
  };

   return (
    <div className={`filters-container ${isMobile ? "mobile" : ""}`}>
      
      {isMobile && (
        <div className="filters-header d-flex justify-content-between align-items-center mb-2">
          <strong>FILTERS</strong>
          <Button
            variant="outline-dark"
            size="sm"
            onClick={onClose}
          >
            ✕
          </Button>
        </div>
      )}

      
      <Card className="p-3 filter-card">
        {!isMobile && <h5 className="filter-title">FILTERS</h5>}

        
        <div className="filter-section">
          <div
            className="filter-header"
            onClick={() => toggleSection("category")}
          >
            <span>Category</span>
            {openSection.category ? <FaChevronUp /> : <FaChevronDown />}
          </div>

          {openSection.category &&
            categories.map((cat) => (
              <Form.Check
                key={cat}
                type="radio"
                label={cat}
                name="category"
                checked={selectedCategory === cat}
                onChange={() => handleCategoryChange(cat)}
              />
            ))}
        </div>

        
        <div className="filter-section">
          <div
            className="filter-header"
            onClick={() => toggleSection("metal")}
          >
            <span>Metal</span>
            {openSection.metal ? <FaChevronUp /> : <FaChevronDown />}
          </div>

          {openSection.metal &&
            metals.map((metal) => (
              <Form.Check
                key={metal}
                type="radio"
                label={metal}
                name="metal"
                checked={metalType === metal}
                onChange={() => handleMetalChange(metal)}
              />
            ))}
        </div>

  
        <div className="filter-section">
          <div
            className="filter-header"
            onClick={() => toggleSection("collection")}
          >
            <span>Collection</span>
            {openSection.collection ? <FaChevronUp /> : <FaChevronDown />}
          </div>

          {openSection.collection &&
            collections.map((col) => (
              <Form.Check
                key={col}
                type="radio"
                label={col}
                name="collection"
                checked={selectedCollection === col}
                onChange={() => handleCollectionChange(col)}
              />
            ))}
        </div>

      
        <div className="filter-section">
          <div
            className="filter-header"
            onClick={() => toggleSection("price")}
          >
            <span>Price</span>
            {openSection.price ? <FaChevronUp /> : <FaChevronDown />}
          </div>

          {openSection.price && (
            <>
              <Form.Range
                min={1000}
                max={10000}
                step={500}
                value={priceRange}
                onChange={handlePriceChange}
              />
              <div className="price-text">Up to ₹{priceRange}</div>
            </>
          )}
        </div>

        
        <Button
          variant="outline-danger"
          className="w-100 mt-3"
          onClick={clearFilters}
        >
          Clear All
        </Button>
      </Card>
    </div>
  );
}

export default Filters;
    
    