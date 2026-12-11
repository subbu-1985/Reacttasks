import React from "react";
import "./Banner.css";

function Banner() {
  return (
    <section className="banner" id="home">
      <div className="container banner-container">
        <div className="banner-content">
          <p className="banner-tag">GOOD FOOD,For Better Health</p>
          <h1 className="banner-title">
            Delicious food, delivered to your door!
          </h1>
          <p className="banner-desc">
            Discover your favourite meals from the best restaurants around you.
          </p>

          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Search your favourite food..." />
            <button className="search-btn">Search</button>
          </div>
        </div>

        <div className="banner-image-wrap">
          <img
            src="https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/hyderabadi_biryani%20(2).webp"
            alt="Dum Biryani"
            className="banner-image"
          />
        </div>
      </div>
    </section>
  );
}

export default Banner;