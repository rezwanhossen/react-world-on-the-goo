import React, { use } from "react";
import Country from "../country/Country";
import "./Countrys.css";

const Counrtys = ({ countrysPromis }) => {
  const countryPronise = use(countrysPromis);
  const counteryDatas = countryPronise.countries;

  return (
    <div>
      <h1>Countries {counteryDatas.length} </h1>
      <div className="countrys">
        {counteryDatas.map((country) => (
          <Country key={country.cca3.cca3} country={country}></Country>
        ))}
      </div>
    </div>
  );
};

export default Counrtys;
