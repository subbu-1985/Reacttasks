import React from "react";
import "./Offers.css";

function Offers() {
  return (
    <section className="offers-section" id="offers">
      <div className="container">
        <div className="offer-banner">
          <div className="offer-content">
            <p className="offer-tag">LIMITED TIME OFFER</p>
            <h2 className="offer-title">
              Good food deserves <br /> a great deal!
            </h2>
            <p className="offer-desc">Enjoy 25% OFF on your first order.</p>
            <span className="offer-code">Use code: FIRST25</span>
          </div>

          <div className="offer-badge">
            <span className="offer-percent">25%</span>
            <span className="offer-off">OFF</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Offers;