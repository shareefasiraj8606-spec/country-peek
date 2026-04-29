import { Link } from "react-router-dom";
import CountryCard from "../components/CountryCard";
import Loader from "../components/Loader";
import useCountries from "../hooks/useCountries";
import { useFavourites } from "../hooks/useFavourites";

function Favourites() {
  const { countries, loading, error } = useCountries();
  const { favouriteIds, clearFavourites } = useFavourites();
  const favouriteCountries = countries.filter((country) =>
    favouriteIds.includes(country.cca3),
  );

  return (
    <div className="page">
      <section className="section-heading">
        <div>
          <p className="eyebrow">Saved countries</p>
          <h1>Favourites</h1>
        </div>

        {favouriteCountries.length ? (
          <button type="button" className="button-link" onClick={clearFavourites}>
            Clear all
          </button>
        ) : null}
      </section>

      {error ? <p className="notice">{error}</p> : null}

      {loading ? (
        <Loader />
      ) : favouriteCountries.length ? (
        <div className="country-grid">
          {favouriteCountries.map((country) => (
            <CountryCard key={country.cca3} country={country} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No favourites yet</h2>
          <p>Save countries from the home page to find them here quickly.</p>
          <Link to="/" className="button-link">
            Browse countries
          </Link>
        </div>
      )}
    </div>
  );
}

export default Favourites;
