import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getRandomPalette } from "../utils/colorUtils";
import './ColorOfTheDay.css';

const ColorOfTheDay = () => {
  const navigate = useNavigate();
  const [todayColor, setTodayColor] = useState(null);

  useEffect(() => {
    // 1. Генеруємо 1 випадковий колір за допомогою вашої бібліотеки
    const randomHexArray = getRandomPalette(1); 
    const hex = randomHexArray[0].replace('#', ''); // Прибираємо решітку для URL

    // 2. Список випадкових описів, щоб вони теж змінювалися
    const descriptions = [
      "A moody shade that breathes tranquility, blending adventure and depth.",
      "A vibrant and energetic tone designed to spark your creative projects.",
      "Sophisticated and elegant, this hue brings a modern touch to any palette.",
      "A natural, earthy tone inspired by the world's most hidden landscapes."
    ];
    
    const randomDescription = descriptions[Math.floor(Math.random() * descriptions.length)];

    // 3. Оновлюємо стан
    setTodayColor({
      hex: hex,
      name: "Daily Inspiration", // Можна замінити на динамічну назву пізніше
      description: randomDescription
    });
  }, []); // [] означає, що код спрацює один раз при завантаженні сторінки

  if (!todayColor) return null; // Поки колір генерується, нічого не рендеримо

  return (
    <section className="color-day-section">
      <div className="color-day-container">
        <div className="color-day-info">
          <p className="description-text">
            Coolors is the lightning-fast, ultra-intuitive color palette generator 
            for designers, creators, and anyone seeking visual harmony.
          </p>
        </div>

        {/* Картка, яка веде на сторінку /colors/HEX */}
        <div className="color-card" onClick={() => navigate(`/colors/${todayColor.hex}`)}>
          <p className="card-label">COLOR OF THE DAY</p>
          <div className="card-content">
            <div 
              className="color-box" 
              style={{ backgroundColor: `#${todayColor.hex}` }}
            ></div>
            <div className="color-details">
              <h4>{todayColor.name}</h4>
              <p>{todayColor.description}</p>
              <span className="hex-value">#{todayColor.hex.toUpperCase()}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ColorOfTheDay;