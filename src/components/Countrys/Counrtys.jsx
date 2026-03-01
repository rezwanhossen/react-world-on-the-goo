import React, { use, useState } from "react";
import Country from "../country/Country";
import "./Countrys.css";

const Counrtys = ({ countrysPromis }) => {
  const countryPronise = use(countrysPromis);
  const [visitedCountrys, setvisitedCountrys] = useState([]);
  const counteryDatas = countryPronise.countries;
  const handelVisitedCounters = (country) => {
    const newAddCountry = [...visitedCountrys, country];
    setvisitedCountrys(newAddCountry);
  };

  return (
    <div>
      <h1>Countries {counteryDatas.length} </h1>
      <div>
        <p>visited countrys: {visitedCountrys.length} </p>
        <ul>
          {visitedCountrys.map((co) => (
            <li key={co.cca3.cca3}>{co.name.common}</li>
          ))}
        </ul>
      </div>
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
