import React from "react";

const Basket = ({ basket }) => {
  return (
    <div>

      <h2>Корзина</h2>

      {basket.length === 0 ? (
        <p>Корзина пустая</p>
      ) : (
        basket.map((item, index) => (
          <div key={index}>
            <h4>{item.name}</h4>
            <p>{item.price}$</p>
          </div>
        ))
      )}

    </div>
  );
};

export default Basket;