function SearchBar({ query, onQueryChange }) {
  return (
    <div className="search-bar">
      <label className="search-bar__label" htmlFor="country-search">
        Search
      </label>
      <input
        id="country-search"
        type="text"
        className="search-bar__input"
        placeholder="Search for a country..."
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        aria-label="Search for a country"
      />
    </div>
  );
}

export default SearchBar;
