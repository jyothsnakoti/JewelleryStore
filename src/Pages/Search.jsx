function Search({ setSearchTerm }) {
  return (
    <input
      type="search"
      placeholder="Search jewellery..."
      className="form-control"
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  );
}

export default Search;
