import React from 'react';

export default function About1() {
  return (
    <section className="menu" id="menu">
      {/* About menu */}
      <div className="heading">
        <span>Food Menu</span>
        <h2>Fresh taste and great price</h2>
      </div>

      <div className="menu-container">
        <div className="box">
          <div className="box-img">
            <img src="img/food1.png" alt="Chicken burger" />
          </div>
          <h2>Chicken Burger</h2>
          <h3>Tasty Food</h3>
          <span>$11.00</span>
          <i className="bx bxs-cart-alt"></i>
        </div>

        <div className="box">
          <div className="box-img">
            <img src="img/food2.png" alt="Special Beef Burger" />
          </div>
          <h2>Special Beef Burger</h2>
          <h3>Tasty Food</h3>
          <span>$11.00</span>
          <i className="bx bxs-cart-alt"></i>
        </div>

        <div className="box">
          <div className="box-img">
            <img src="img/food3 (1).png" alt="Chicken Fry Burger" />
          </div>
          <h2>Chicken Fry Burger</h2>
          <h3>Tasty Food</h3>
          <span>$11.00</span>
          <i className="bx bxs-cart-alt"></i>
        </div>
      </div>
    </section>
  );
}
