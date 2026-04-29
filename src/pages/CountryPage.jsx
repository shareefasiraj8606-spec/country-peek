import { Link, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import useCountries from "../hooks/useCountries";
import { useFavourites } from "../hooks/useFavourites";

const formatNumber = new Intl.NumberFormat("en-US");

function DetailRow({ label, value }) {
  return (
    <div className="detail-row">
      <dt>{label}</dt>
      <dd>{value || "N/A"}</dd>
    </div>
  );
}

function CountryPage() {
  const { code } = useParams();
  const { countries, loading, error } = useCountries();
  const { isFavourite, toggleFavourite } = useFavourites();

  const country = countries.find(
    (countryItem) => countryItem.cca3.toLowerCase() === code?.toLowerCase(),
  );

  const borderCountries = country
    ? country.borders
        .map((borderCode) =>
          countries.find((countryItem) => countryItem.cca3 === borderCode),
        )
        .filter(Boolean)
    : [];

  if (loading) {
    return (
      <div className="page">
        <Loader />
      </div>
    );
  }

  if (!country) {
    return (
      <div className="page">
        <div className="empty-state">
          <h1>Country not found</h1>
          <p>The country could not be loaded from the current data set.</p>
          <Link to="/" className="button-link">
            Back to countries
          </Link>
        </div>
      </div>
    );
  }

  const saved = isFavourite(country.cca3);

  return (
    <div className="page">
      <Link to="/" className="back-link">
        Back to countries
      </Link>

      {error ? <p className="notice">{error}</p> : null}

      <article className="country-detail">
        <div className="country-detail__flag">
          {country.flagImage ? (
            <img src={country.flagImage} alt={country.flagAlt} />
          ) : (
            <span>{country.cca3}</span>
          )}
        </div>

        <div className="country-detail__content">
          <p className="eyebrow">{country.region}</p>
          <div className="country-detail__title">
            <div>
              <h1>{country.name}</h1>
              <p>{country.officialName}</p>
            </div>

            <button
              type="button"
              className={`button-link ${saved ? "button-link--active" : ""}`}
              onClick={() => toggleFavourite(country.cca3)}
            >
              {saved ? "Saved" : "Save favourite"}
            </button>
          </div>

          <dl className="detail-grid">
            <DetailRow label="Capital" value={country.capital} />
            <DetailRow label="Subregion" value={country.subregion} />
            <DetailRow
              label="Population"
              value={formatNumber.format(country.population)}
            />
            <DetailRow label="Area" value={`${formatNumber.format(country.area)} km2`} />
            <DetailRow label="Languages" value={country.languages.join(", ")} />
            <DetailRow label="Currencies" value={country.currencies.join(", ")} />
            <DetailRow label="Timezones" value={country.timezones.slice(0, 3).join(", ")} />
            <DetailRow label="UN member" value={country.unMember ? "Yes" : "No"} />
          </dl>

          <div className="country-detail__actions">
            {country.mapsUrl ? (
              <a href={country.mapsUrl} target="_blank" rel="noreferrer">
                Open map
              </a>
            ) : null}
          </div>

          {borderCountries.length ? (
            <section className="border-list" aria-label="Border countries">
              <h2>Border countries</h2>
              <div>
                {borderCountries.map((borderCountry) => (
                  <Link key={borderCountry.cca3} to={`/country/${borderCountry.cca3}`}>
                    {borderCountry.name}
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </article>
    </div>
  );
}

export default CountryPage;
