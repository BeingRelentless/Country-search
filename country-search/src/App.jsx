import { useEffect, useState } from "react";
import "./App.css";
import Search from "./components/Search";
import Countries from "./components/Countries";

function App() {
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [search, setSearch] = useState("");
  const searchHandler = (e) => {
    // console.log("hello")
    const searchText = e.target.value.trim();
    searchText.trim(); // doesnt work because string are immutable
    // console.log(searchText)
    setSearch(searchText);
    const filtered = countries.filter((country) =>
      country.common.toLowerCase().includes(searchText.toLowerCase()),
    );
    setFilteredCountries(filtered);
  };

  useEffect(() => {
    async function fetchCountries() {
      const res = await fetch(
        "https://countries-search-data-prod-812920491762.asia-south1.run.app/countries",
      );
      const data = await res.json();
      setCountries(data);
      setFilteredCountries(data);
    }

    fetchCountries();
  }, []);
  return (
    <>
      <header className="search-bar">
        <Search
          search={search}
          setSearch={setSearch}
          searchHandler={searchHandler}
        />
      </header>
      <body>
        <section>
          <Countries countries={filteredCountries} />
        </section>
      </body>
    </>
  );
}

export default App;
