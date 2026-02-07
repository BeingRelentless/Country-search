import React from "react";

function Search({search, searchHandler}) {
  return (
    <div >
      <input
        type="text"
        placeholder="Search for a country"
        value={search}
        onChange={searchHandler}
        style={{width:"300px"}}
      />
    </div>
  );
}

export default Search;
