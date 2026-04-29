import { Link } from "react-router-dom";
import { useFavourites } from "../hooks/useFavourites";

const formatNumber = new Intl.NumberFormat("en-US");

function CountryCard({ country }) {
  const { isFavourite, toggleFavourite } = useFavourites();
  const saved = isFavourite(country.cca3);

  return (
    <article className="country-card">
      <Link to={`/country/${country.cca3}`} className="country-card__flag">
        {country.flagImage ? (
          <img src={country.flagImage} alt={country.flagAlt} loading="lazy" />
        ) : (
          <span>{country.cca3}</span>
        )}
      </Link>

      <div className="country-card__body">
        <div className="country-card__header">
          <div>
            <p className="country-card__region">{country.region}</p>
            <h2>{country.name}</h2>
          </div>

          <button
            type="button"
            className={`icon-button ${saved ? "icon-button--active" : ""}`}
            onClick={() => toggleFavourite(country.cca3)}
            aria-label={saved ? `Remove ${country.name}` : `Save ${country.name}`}
            title={saved ? "Remove favourite" : "Save favourite"}
          >
            {saved ? "Saved" : "Save"}
          </button>
        </div>

        <dl className="country-card__facts">
          <div>
            <dt>Capital</dt>
            <dd>{country.capital || "N/A"}</dd>
          </div>
          <div>
            <dt>Population</dt>
            <dd>{formatNumber.format(country.population)}</dd>
          </div>
        </dl>

        <Link to={`/country/${country.cca3}`} className="country-card__link">
          View details
        </Link>
      </div>
    </article>
  );
}

export default CountryCard;
