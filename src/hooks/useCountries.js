import { useEffect, useState } from "react";

const API_URL =
  "https://restcountries.com/v3.1/all?fields=name,cca2,cca3,capital,region,subregion,population,flags,languages,currencies,maps,borders,area,timezones,independent,unMember";

const FALLBACK_COUNTRIES = [
  {
    name: "India",
    officialName: "Republic of India",
    cca2: "IN",
    cca3: "IND",
    capital: "New Delhi",
    region: "Asia",
    subregion: "Southern Asia",
    population: 1380004385,
    area: 3287590,
    flagImage: "https://flagcdn.com/w320/in.png",
    flagAlt: "Flag of India",
    languages: ["Hindi", "English"],
    currencies: ["Indian rupee"],
    borders: [],
    timezones: ["UTC+05:30"],
    mapsUrl: "https://goo.gl/maps/WSk3fLwG4vtPQetp7",
    independent: true,
    unMember: true,
  },
  {
    name: "Japan",
    officialName: "Japan",
    cca2: "JP",
    cca3: "JPN",
    capital: "Tokyo",
    region: "Asia",
    subregion: "Eastern Asia",
    population: 125836021,
    area: 377930,
    flagImage: "https://flagcdn.com/w320/jp.png",
    flagAlt: "Flag of Japan",
    languages: ["Japanese"],
    currencies: ["Japanese yen"],
    borders: [],
    timezones: ["UTC+09:00"],
    mapsUrl: "https://goo.gl/maps/NGTLSCSrA8bMrvnX9",
    independent: true,
    unMember: true,
  },
  {
    name: "Brazil",
    officialName: "Federative Republic of Brazil",
    cca2: "BR",
    cca3: "BRA",
    capital: "Brasilia",
    region: "Americas",
    subregion: "South America",
    population: 212559409,
    area: 8515767,
    flagImage: "https://flagcdn.com/w320/br.png",
    flagAlt: "Flag of Brazil",
    languages: ["Portuguese"],
    currencies: ["Brazilian real"],
    borders: [],
    timezones: ["UTC-05:00", "UTC-04:00", "UTC-03:00"],
    mapsUrl: "https://goo.gl/maps/waCKk21HeeqFzkNC9",
    independent: true,
    unMember: true,
  },
  {
    name: "France",
    officialName: "French Republic",
    cca2: "FR",
    cca3: "FRA",
    capital: "Paris",
    region: "Europe",
    subregion: "Western Europe",
    population: 67391582,
    area: 551695,
    flagImage: "https://flagcdn.com/w320/fr.png",
    flagAlt: "Flag of France",
    languages: ["French"],
    currencies: ["Euro"],
    borders: [],
    timezones: ["UTC+01:00"],
    mapsUrl: "https://goo.gl/maps/g7QxxSFsWyTPKuzd7",
    independent: true,
    unMember: true,
  },
  {
    name: "Kenya",
    officialName: "Republic of Kenya",
    cca2: "KE",
    cca3: "KEN",
    capital: "Nairobi",
    region: "Africa",
    subregion: "Eastern Africa",
    population: 53771300,
    area: 580367,
    flagImage: "https://flagcdn.com/w320/ke.png",
    flagAlt: "Flag of Kenya",
    languages: ["English", "Swahili"],
    currencies: ["Kenyan shilling"],
    borders: [],
    timezones: ["UTC+03:00"],
    mapsUrl: "https://goo.gl/maps/Ni9M7wcCxf8bJHLX8",
    independent: true,
    unMember: true,
  },
  {
    name: "Australia",
    officialName: "Commonwealth of Australia",
    cca2: "AU",
    cca3: "AUS",
    capital: "Canberra",
    region: "Oceania",
    subregion: "Australia and New Zealand",
    population: 25687041,
    area: 7692024,
    flagImage: "https://flagcdn.com/w320/au.png",
    flagAlt: "Flag of Australia",
    languages: ["English"],
    currencies: ["Australian dollar"],
    borders: [],
    timezones: ["UTC+10:00"],
    mapsUrl: "https://goo.gl/maps/DcjaDa7UbhnZTndH6",
    independent: true,
    unMember: true,
  },
];

function objectValues(value) {
  return value ? Object.values(value) : [];
}

function normaliseCountry(country) {
  return {
    name: country.name?.common ?? "Unknown country",
    officialName: country.name?.official ?? country.name?.common ?? "Unknown",
    cca2: country.cca2 ?? "",
    cca3: country.cca3 ?? "",
    capital: country.capital?.[0] ?? "",
    region: country.region ?? "Other",
    subregion: country.subregion ?? "",
    population: country.population ?? 0,
    area: country.area ?? 0,
    flagImage: country.flags?.svg ?? country.flags?.png ?? "",
    flagAlt: country.flags?.alt ?? `Flag of ${country.name?.common ?? "country"}`,
    languages: objectValues(country.languages),
    currencies: objectValues(country.currencies).map((currency) => currency.name),
    borders: country.borders ?? [],
    timezones: country.timezones ?? [],
    mapsUrl: country.maps?.googleMaps ?? "",
    independent: country.independent,
    unMember: country.unMember,
  };
}

function sortByName(countries) {
  return [...countries].sort((firstCountry, secondCountry) =>
    firstCountry.name.localeCompare(secondCountry.name),
  );
}

function useCountries() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadCountries() {
      try {
        const response = await fetch(API_URL, { signal: controller.signal });

        if (!response.ok) {
          throw new Error("Country data request failed");
        }

        const data = await response.json();
        setCountries(sortByName(data.map(normaliseCountry)));
        setError("");
      } catch (requestError) {
        if (requestError.name === "AbortError") {
          return;
        }

        setCountries(sortByName(FALLBACK_COUNTRIES));
        setError("Live country data is unavailable, so a sample set is shown.");
      } finally {
        setLoading(false);
      }
    }

    loadCountries();

    return () => controller.abort();
  }, []);

  return { countries, loading, error };
}

export default useCountries;
