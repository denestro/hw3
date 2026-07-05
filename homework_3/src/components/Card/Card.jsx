import React from "react";

const Card = ({ item, addBasket }) => {
  return (
    <div className="cardStore">

      <img src={item.image} alt={item.name} width="150" />

      <h4>{item.name}</h4>

      <p>Цена: {item.price}$</p>

      <p>Количество: {item.count}</p>

      <button onClick={() => addBasket(item)}>
        Добавить в корзину
      </button>

    </div>
  );
};

export default Card;