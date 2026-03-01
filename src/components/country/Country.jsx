import React, { useState } from "react";
import "./Country.css";
const Country = ({ country, handelVisitedCounters }) => {
  const [visited, setVisited] = useState(false);
  const handelvisited = () => {
    setVisited(!visited);
    handelVisitedCounters(country);
  };
  return (
    <div className={`country ${visited && "condition"}`}>
      <h3>
        <b>Name :</b> {country.name.common}
      </h3>
      <p>
        <b>Official Name :</b> {country.name?.official}{" "}
      </p>
      <img
        className="image"
        src={country.flags?.flags?.png}
        alt={country.flags?.flags?.alt}
      />
      <p>Population : {country.population?.population} </p>
      <p>
        Area : {country.area?.area}{" "}
        {country.area?.area > 300000 ? "Big Country " : "Small country"}
      </p>
      <button onClick={handelvisited}>
        {visited ? "visited" : "Not Visited"}
      </button>
    </div>
  );
};

export default Country;
