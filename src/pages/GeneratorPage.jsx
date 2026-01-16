import React, { useState, useEffect, useCallback } from 'react';
import './GeneratorPage.css';

// 1. Фіксований набір з 20 кольорів
const MY_COLORS = [
    '#faa794ff', '#9df9aeff', '#97a8f5ff', '#bf68c5ff', '#f37dbcff', 
    '#8dfff9ff', '#f4f89fff', '#efb990ff', '#c6a0f7ff', '#9bf2c1ff',
    '#e55555ff', '#8484f5ff', '#8bf48bff', '#f5f595ff', '#f795f7ff',
    '#a2fbfbff', '#ecc67eff', '#f599f5ff', '#93eeeeff', '#9a1a1aff'
];

const GeneratorPage = () => {
    // 2. Початковий стан: два випадкових кольори
    const [colors, setColors] = useState(() => {
        const first = MY_COLORS[Math.floor(Math.random() * MY_COLORS.length)];
        const second = MY_COLORS[Math.floor(Math.random() * MY_COLORS.length)];
        return [
            { hex: first, isSaved: false },
            { hex: second, isSaved: false }
        ];
    });

    // Оновлення кольорів при натисканні пробілу
    const getRandomFromList = useCallback(() => {
        setColors(prev => prev.map(col => ({
            ...col,
            hex: col.isSaved ? col.hex : MY_COLORS[Math.floor(Math.random() * MY_COLORS.length)]
        })));
    }, []);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                getRandomFromList();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [getRandomFromList]);

    // 3. Метод змішування кольорів (без Alpha-каналу для розрахунку)
    const mixColors = (color1, color2) => {
        const c1 = color1.replace('#', '').substring(0, 6);
        const c2 = color2.replace('#', '').substring(0, 6);

        const r1 = parseInt(c1.substring(0, 2), 16);
        const g1 = parseInt(c1.substring(2, 4), 16);
        const b1 = parseInt(c1.substring(4, 6), 16);

        const r2 = parseInt(c2.substring(0, 2), 16);
        const g2 = parseInt(c2.substring(2, 4), 16);
        const b2 = parseInt(c2.substring(4, 6), 16);

        const r = Math.floor((r1 + r2) / 2);
        const g = Math.floor((g1 + g2) / 2);
        const b = Math.floor((b1 + b2) / 2);

        const toHex = (n) => n.toString(16).padStart(2, '0');
        return `#${toHex(r)}${toHex(g)}${toHex(b)}ff`.toUpperCase();
    };

    // 4. Додавання кольору між існуючими (max 7)
    const handleAddBetween = (index) => {
        if (colors.length >= 7) return;

        const mixedHex = mixColors(colors[index].hex, colors[index + 1].hex);
        const newColor = { hex: mixedHex, isSaved: false };
        
        const updated = [...colors];
        updated.splice(index + 1, 0, newColor);
        setColors(updated);
    };

    const toggleSave = (index) => {
        const updated = [...colors];
        updated[index].isSaved = true;
        setColors(updated);
    };

    return (
        <div className="generator-container">
            {colors.map((color, index) => (
                <div 
                    key={index} 
                    className="color-column" 
                    style={{ backgroundColor: color.hex }}
                >
                    {/* Іконки дій (з'являються при hover) */}
                    <div className="color-actions">
                        <div className="icon">✕</div>
                        <div className="icon">田</div>
                        <div className="icon">⬇</div>
                        <div 
                            className={`icon heart-icon ${color.isSaved ? 'saved' : ''}`}
                            onClick={(e) => {
                                e.stopPropagation();
                                toggleSave(index);
                            }}
                        >
                            {color.isSaved ? '♥' : '♡'}
                        </div>
                        <div className="icon">🔓</div>
                    </div>
                    
                    {/* Текстова інформація */}
                    <div className="color-info">
                        <span className="color-hex">{color.hex}</span>
                        <span className="color-name">Custom Mix</span>
                    </div>

                    {/* Кнопка "+" на межі колонок */}
                    {index < colors.length - 1 && (
                        <div className="add-divider">
                            <button 
                                className="add-btn" 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleAddBetween(index);
                                }}
                            >
                                +
                            </button>
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default GeneratorPage;