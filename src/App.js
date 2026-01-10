import { useState, useEffect } from "react";

import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const url =
    "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries";

  useEffect(() => {
    fetch(url)
      .then((response) => response.json())
      .then((data) => setCountries(data))
      .catch((error) => console.error(error));
  }, []);

 const filteredCountries = countries.filter((country) =>
  country.common.toLowerCase().includes(searchTerm.toLowerCase())
);
  
  return (
    <div className="app">
      <input
        type="text"
        placeholder="search for a country"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      {/* <input /> */}
        <div className="countriesContainer">
        {countries.length===0?(<p>Loading Countries....</p>):(
        filteredCountries.map((country, index) => (
          <div className="countryCard" key={index}>
            <img src={country.png} alt={country.common} />
            <p>{country.common}</p>
          </div>)
        ))}
      </div>
    </div>
   
  );
}
export default App;
