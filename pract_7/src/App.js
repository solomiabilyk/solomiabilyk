import React from 'react';
import './App.css';

const FurnitureItem = ({ data }) => {
  const { title, currentPrice, previousPrice, imageSrc, isOnSale } = data;
  
  return (
    <article className="item-card">
      <div className="image-wrapper">
        {isOnSale && <span className="sale-tag">SALE</span>}
        <img src={imageSrc} alt={title} className="item-image" />
      </div>
      <h3 className="item-name">{title}</h3>
      <div className="price-container">
        <span className="current-price">${currentPrice.toFixed(2)}</span>
        {previousPrice && <span className="old-price">${previousPrice.toFixed(2)}</span>}
      </div>
    </article>
  );
};

function App() {
  const inventory = [
    { id: 'p1', title: "Arne Jacobsen Egg Chair blue", currentPrice: 199, previousPrice: 220, imageSrc: "/imgs/arne_jacobsen_egg_chair_blue_1_medium.avif", isOnSale: true },
    { id: 'p2', title: "Attractive round chair", currentPrice: 60, imageSrc: "/imgs/attractive_round_chair_on_low_revolving_base_1_medium.avif" },
    { id: 'p3', title: "Avenue Six Roundabout", currentPrice: 78, imageSrc: "/imgs/avenue_six_roundabout_spring_green_low_circle_lounger_1_medium.avif" },
    { id: 'p4', title: "CAMILLA Armchair", currentPrice: 469, imageSrc: "/imgs/camilla_armchair_1_medium.avif" },
    { id: 'p5', title: "Le Corbusier Armchair", currentPrice: 399, previousPrice: 400, imageSrc: "/imgs/le_corbusier_armchair_1_medium.avif", isOnSale: true },
    { id: 'p6', title: "Le Corbusier LC7 Chair", currentPrice: 420, imageSrc: "/imgs/le_corbusier_lc7_chair_furniture_1_medium.avif" },
    { id: 'p7', title: "Mesa Modern Round Table", currentPrice: 265, imageSrc: "/imgs/mesa_modern_round_dining_table_1_medium.avif" },
    { id: 'p8', title: "Miss K Table Lamp", currentPrice: 170, imageSrc: "/imgs/miss_k_table_lamp_by_flos_1_medium.avif" },
    { id: 'p9', title: "Modern Contemporary Storage", currentPrice: 320, previousPrice: 400, imageSrc: "/imgs/modern_contemporary_self_storage_furniture_hipster_by_zuo_modern_1_medium.avif", isOnSale: true },
    { id: 'p10', title: "Modern Cardboard Chair", currentPrice: 265, imageSrc: "/imgs/modern_design_cardboard_wiggle_chair_1_medium.avif" },
    { id: 'p11', title: "Oksana Dining Table", currentPrice: 199, imageSrc: "/imgs/oksana_dining_table_1_medium.avif" },
    { id: 'p12', title: "PK20 Easy Chair", currentPrice: 60, imageSrc: "/imgs/pk20_easy_chair_by_designer_poul_kjaerholm_for_fritz_hansen_1_medium.avif" },
  ];

  return (
    <div className="store-wrapper">
      <header className="site-header">
        <nav className="user-menu">
          <a href="#login">Log in</a>
          <a href="#register">Create an account</a>
          <a href="#checkout">Check out</a>
        </nav>
        
        <div className="header-flex">
          <div className="brand">
            <h1 className="brand-logo">Furniture<span>Store</span></h1>
            <small className="brand-slogan">The biggest choice on the web</small>
          </div>
          
          <div className="user-controls">
            <div className="shopping-cart">
              <span className="icon">🛒</span>
              <p>My cart: <strong>0 item(s) — $0.00</strong></p>
            </div>
            <form className="search-bar" onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder="Search store..." />
              <button type="submit">🔍</button>
            </form>
          </div>
        </div>
      </header>

      <section className="main-content">
        <h2 className="section-heading">Featured Products</h2>
        <div className="items-grid">
          {inventory.map((item) => (
            <FurnitureItem key={item.id} data={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;