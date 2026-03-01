import React, { use } from "react";

const Counrtys = ({ countrysPromis }) => {
  const countryPronise = use(countrysPromis);
  const counteryDatas = countryPronise.countries;
  console.log(counteryDatas);

  return (
    <div>
      <h1>Countries {counteryDatas.length} </h1>
    </div>
  );
};

export default Counrtys;
