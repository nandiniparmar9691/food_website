import React from "react";

const Menu = () => {
  const items = [
    { id: 1, name: "Pizza", price: "₹250", img: "/images/pizza.png" },
    { id: 2, name: "Burger", price: "₹150", img: "/images/burger.png" },
    { id: 3, name: "Pasta", price: "₹200", img: "/images/pasta.png" },
    { id: 4, name: "Cold Drink", price: "₹80", img: "/images/drink.png" }
  ];

  return (
    <section className="menu">
      <div className="heading">
        <span>Food Menu</span>
        <h2>Fresh Taste & Great Price</h2>
      </div>

      <div className="menu-container">
        {items.map((item) => (
          <div className="box" key={item.id}>
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <span>{item.price}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Menu;
