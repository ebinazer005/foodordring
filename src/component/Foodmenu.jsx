import { useEffect, useState, useContext } from "react";
import { formatPrice } from "./formater";
import Button from "./button";
import CartContext from "./store/cartContext";

const Foodmenu = () => {
  const [loadingMeal, setLoadingMeal] = useState([]);
  const cartCtx = useContext(CartContext);

  useEffect(() => {
    const foodData = async () => {
      const response = await fetch("http://localhost:3000/meals");

      if (!response.ok) {
        throw new Error("fetching data error");
      }

      const resultData = await response.json();
      setLoadingMeal(resultData);
    };

    foodData();
    console.log("reload");
  }, []);

  const addToCard = (meal) => { 
    cartCtx.addItems(meal);
   
  };

  return (
    <div id="meals">
      {loadingMeal.map((meal) => (
        <li key={meal.id} className="meal-item">
          <img src={`http://localhost:3000/${meal.image}`} alt={meal.name} />
          <h3>{meal.name}</h3>
          <div className="meal-item-price">
            {formatPrice.format(meal.price)}
          </div>
          <div className="meal-item-description">
            <p>{meal.description}</p>
          </div>
          <div className="meal-item-actions">
            <Button buttontype={false} onClickFunction={() => addToCard(meal)}>
              Add to cart
            </Button>
          </div>
        </li>
      ))}
    </div>
  );
};

export default Foodmenu;
