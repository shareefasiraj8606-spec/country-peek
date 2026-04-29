const REGIONS = ["Africa", "Americas", "Asia", "Europe", "Oceania"];

function FilterBar({ region, onRegionChange, sortBy, onSortChange }) {
  return (
    <div className="filter-bar">
      <label className="filter-bar__field">
        <span>Region</span>
        <select
          value={region}
          onChange={(event) => onRegionChange(event.target.value)}
        >
          <option value="all">All regions</option>
          {REGIONS.map((regionName) => (
            <option key={regionName} value={regionName}>
              {regionName}
            </option>
          ))}
        </select>
      </label>

      <label className="filter-bar__field">
        <span>Sort</span>
        <select
          value={sortBy}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <option value="name">Name</option>
          <option value="population-desc">Population high to low</option>
          <option value="population-asc">Population low to high</option>
          <option value="area-desc">Area high to low</option>
        </select>
      </label>
    </div>
  );
}

export default FilterBar;
