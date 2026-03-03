import React from "react";
import { NavLink } from "react-router-dom";

const Cards = ({ detail }) => {
  return (
    <div className="meals">
      {!detail ? (
        <h2>Sorry Data Not Found</h2>
      ) : (
        detail.map((curItem) => {
          return (
            <div className="mealImg" key={curItem.idMeal}>
              <img
                src={curItem.strMealThumb}
                alt={curItem.strMeal}
              />
              <p>{curItem.strMeal}</p>

              <NavLink to={`/${curItem.idMeal}`}>
                <button>Recipe</button>
              </NavLink>
            </div>
          );
        })
      )}
    </div>
  );
};

export default Cards;