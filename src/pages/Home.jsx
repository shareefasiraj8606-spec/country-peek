import { useMemo, useState } from "react";
import CountryCard from "../components/CountryCard";
import FilterBar from "../components/FilterBar";
import Loader from "../components/Loader";
import SearchBar from "../components/SearchBar";
import useCountries from "../hooks/useCountries";

function Home() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const { countries, loading, error } = useCountries();
  const hasSearch = query.trim().length > 0;

  const visibleCountries = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return countries
      .filter((country) => {
        const matchesRegion = region === "all" || country.region === region;
        const searchableText = [
          country.name,
          country.officialName,
          country.capital,
          country.cca2,
          country.cca3,
        ]
          .join(" ")
          .toLowerCase();

        return (
          hasSearch &&
          matchesRegion &&
          searchableText.includes(normalizedQuery)
        );
      })
      .sort((firstCountry, secondCountry) => {
        if (sortBy === "population-desc") {
          return secondCountry.population - firstCountry.population;
        }

        if (sortBy === "population-asc") {
          return firstCountry.population - secondCountry.population;
        }

        if (sortBy === "area-desc") {
          return secondCountry.area - firstCountry.area;
        }

        return firstCountry.name.localeCompare(secondCountry.name);
      });
  }, [countries, hasSearch, query, region, sortBy]);

  return (
    <div className="home">
      <section className="home__search" aria-label="Country search">
        <SearchBar query={query} onQueryChange={setQuery} />
      </section>

      {!hasSearch ? (
        <p className="home__placeholder">Start searching to explore countries.</p>
      ) : (
        <>
          <FilterBar
            region={region}
            onRegionChange={setRegion}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          {error ? <p className="notice">{error}</p> : null}

          <section className="results" aria-live="polite">
            <div className="results__header">
              <h2>Countries</h2>
              <span>
                {loading
                  ? "Loading"
                  : `${visibleCountries.length} of ${countries.length}`}
              </span>
            </div>

            {loading ? (
              <Loader />
            ) : visibleCountries.length ? (
              <div className="country-grid">
                {visibleCountries.map((country) => (
                  <CountryCard key={country.cca3} country={country} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <h2>No countries found</h2>
                <p>Try a different search or region filter.</p>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}

export default Home;
