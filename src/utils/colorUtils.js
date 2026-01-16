import { ColorPaletteGenerator } from '@martinlaxenaire/color-palette-generator';

/**
 * Генерує масив випадкових HEX-кольорів
 */
export const getRandomPalette = (count = 5) => {
    try {
        const generator = new ColorPaletteGenerator();
        return generator.getRandomPalette({ length: count }).map(el => el.hex);
    } catch (error) {
        console.error("Генератор не зміг створити рандомну палітру:", error);
        return ['#111', '#222', '#333', '#444', '#555'];
    }
};

/**
 * Створює розподілену палітру на основі базового кольору
 */
export const getPalette = (colorHex, count = 6) => {
    try {
        const hex = colorHex.startsWith('#') ? colorHex : `#${colorHex}`;
        const generator = new ColorPaletteGenerator({
            baseColor: hex,
        });
        return generator.getDistributedPalette({ 
            includeBaseColor: true, 
            length: count, 
            sortByBrightness: true 
        }).map(el => el.hex);
    } catch (error) {
        console.error("Генератор не зміг створити палітру від кольору:", error);
        return [];
    }
};

/**
 * ДОДАНО: Конвертує HEX у різні формати (RGB, CMYK, HSL, HSB)
 * Саме цієї функції вам не вистачало для ColorDetailPage!
 */
export const getColorFormats = (hex) => {
    const cleanedHex = hex.replace('#', '');
    
    // HEX to RGB
    const r = parseInt(cleanedHex.substring(0, 2), 16);
    const g = parseInt(cleanedHex.substring(2, 4), 16);
    const b = parseInt(cleanedHex.substring(4, 6), 16);

    // RGB to CMYK
    let c = 1 - (r / 255);
    let m = 1 - (g / 255);
    let y = 1 - (b / 255);
    let k = Math.min(c, m, y);
    
    if (k === 1) {
        c = m = y = 0;
    } else {
        c = Math.round(((c - k) / (1 - k)) * 100);
        m = Math.round(((m - k) / (1 - k)) * 100);
        y = Math.round(((y - k) / (1 - k)) * 100);
    }
    k = Math.round(k * 100);

    // RGB to HSL
    const rNorm = r / 255, gNorm = g / 255, bNorm = b / 255;
    const max = Math.max(rNorm, gNorm, bNorm), min = Math.min(rNorm, gNorm, bNorm);
    let h, s, l = (max + min) / 2;

    if (max === min) {
        h = s = 0;
    } else {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case rNorm: h = (gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0); break;
            case gNorm: h = (bNorm - rNorm) / d + 2; break;
            case bNorm: h = (rNorm - gNorm) / d + 4; break;
            default: break;
        }
        h /= 6;
    }

    return {
        hex: `#${cleanedHex.toUpperCase()}`,
        rgb: `${r}, ${g}, ${b}`,
        cmyk: `${c}, ${m}, ${y}, ${k}`,
        hsl: `${Math.round(h * 360)}°, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%`,
        hsb: `${Math.round(h * 360)}°, ${Math.round(s * 100)}%, ${Math.round(max * 100)}%`
    };
};