import React, { useState } from "react";
import Card from "../Card/Card";
import Basket from "../Basket/Basket";

import img from "../../assets/images/notes.png";

const Store = () => {
  const listCards = [
    {
      id: 1,
      name: "Ноутбук",
      price: 120,
      count: 5,
      image: img,
    },
    {
      id: 2,
      name: "Мышь",
      price: 50,
      count: 3,
      image: img,
    },
    {
      id: 3,
      name: "Наушники",
      price: 110,
      count: 9,
      image: img,
    },
  ];

  const [basket, setBasket] = useState([]);

  const addBasket = (item) => {
    setBasket([...basket, item]);
  };

  return (
    <div className="mainStore">
      {listCards.map((item) => (
        <Card key={item.id} item={item} addBasket={addBasket} />
      ))}

      <Basket basket={basket} />
    </div>
  );
};

export default Store; 