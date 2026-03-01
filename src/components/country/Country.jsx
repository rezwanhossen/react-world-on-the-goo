import React from "react";
import "./Country.css";
const Country = ({ country }) => {
  return (
    <div className="country">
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
    </div>
  );
};

export default Country;
