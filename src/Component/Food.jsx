import React, { useState } from "react";
import Cards from "./Cards";

const Food = () => {
  const [search, setSearch] = useState("");
  const [data, setData] = useState();
  const [msg, setMsg] = useState("Search and Get Recipe's");

  const handleInput = (event) => {
    setSearch(event.target.value);
  };

  const myFun = async () => {
    if (search === "") {
      setMsg("Please Enter Something");
    } else {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
      );
      const jsonData = await response.json();

      if (jsonData.meals) {
        setData(jsonData.meals);
        setMsg("Your Search Result's");
      } else {
        setData(null);
        setMsg("No Recipes Found");
      }
    }
  };

  return (
    <>
      <h1 className="head">FOOD RECIPE APP</h1>

      <div className="container">
        <div className="searchBar">
          <input
            type="text"
            placeholder="Search Meals"
            value={search}
            onChange={handleInput}
          />
          <button onClick={myFun}>Search</button>
        </div>

        <h2 className="msg">{msg}</h2>

        <Cards detail={data} />
      </div>
    </>
  );
};

export default Food;