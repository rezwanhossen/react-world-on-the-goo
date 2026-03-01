import React, { use, useState } from "react";
import Country from "../country/Country";
import "./Countrys.css";

const Counrtys = ({ countrysPromis }) => {
  const countryPronise = use(countrysPromis);
  const [visitedCountrys, setvisitedCountrys] = useState([]);
  const counteryDatas = countryPronise.countries;
  const handelVisitedCounters = (country) => {
    console.log("visited country", country);
  };

  return (
    <div>
      <h1>Countries {counteryDatas.length} </h1>
      <p>visited countrys: </p>
      <div className="countrys">
        {counteryDatas.map((country) => (
          <Country
            key={country.cca3.cca3}
            country={country}
            handelVisitedCounters={handelVisitedCounters}
          ></Country>
        ))}
      </div>
    </div>
  );
};

export default Counrtys;
