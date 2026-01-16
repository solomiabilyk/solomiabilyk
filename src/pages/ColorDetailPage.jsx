import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getColorFormats } from '../utils/colorUtils'; 
import Footer from '../components/Footer';

const ColorDetailPage = () => {
    const { colorHex } = useParams();
    const cleanHex = useMemo(() => colorHex ? colorHex.replace('#', '').trim() : '317873', [colorHex]);
    const hexWithHash = `#${cleanHex}`;

    // Функція для вибору рандомного опису
    const randomDescription = useMemo(() => {
        const texts = [
            "This unique shade captures a moment of creative inspiration, perfect for modern digital interfaces and artistic balanced layouts.",
            "A versatile tone that brings a sense of harmony to any design system, ideal for both bold accents and subtle backgrounds.",
            "Explore the visual depth of this specific hue, carefully generated to provide a professional look for your next big project.",
            "A distinctive color choice that stands out with its own character, helping you create memorable and engaging user experiences."
        ];
        return texts[Math.floor(Math.random() * texts.length)];
    }, [cleanHex]); // змінюється тільки якщо змінюється колір

    const formats = useMemo(() => {
        try {
            return getColorFormats(hexWithHash);
        } catch (e) {
            return { hex: hexWithHash, rgb: '—', cmyk: '—', hsb: '—', hsl: '—' };
        }
    }, [hexWithHash]);

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '120px 20px 60px 20px', fontFamily: 'sans-serif', color: '#111' }}>
            {/* Хлібні крихти без назви кольору */}
            <nav style={{ fontSize: '14px', color: '#888', marginBottom: '30px' }}>
                <Link to="/" style={{ color: '#888', textDecoration: 'none' }}>Colors</Link>
                <span style={{ margin: '0 10px' }}>›</span>
                <strong>Color Details</strong> 
            </nav>

            {/* Заголовок (тільки HEX) та рандомний опис */}
            <header style={{ marginBottom: '50px' }}>
                <h1 style={{ fontSize: '64px', fontWeight: '800', margin: '0 0 20px 0' }}>#{cleanHex.toUpperCase()}</h1>
                <p style={{ fontSize: '20px', color: '#555', maxWidth: '600px', lineHeight: '1.5' }}>
                    {randomDescription}
                </p>
            </header>

            {/* Великий блок кольору */}
            <section style={{ 
                backgroundColor: hexWithHash, 
                width: '100%', 
                height: '400px', 
                borderRadius: '12px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                marginBottom: '80px'
            }}>
                <span style={{ fontSize: '80px', fontWeight: '800', color: 'rgba(255,255,255,0.3)', letterSpacing: '-2px' }}>
                    {cleanHex.toUpperCase()}
                </span>
            </section>

            {/* Conversion */}
            <section>
                <h2 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '40px' }}>Conversion</h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px' }}>
                    <div>
                        <DataRow label="HEX" value={formats.hex} />
                        <DataRow label="RGB" value={formats.rgb} />
                        <DataRow label="CMYK" value={formats.cmyk} />
                        <DataRow label="HSB" value={formats.hsb} />
                        <DataRow label="HSL" value={formats.hsl} />
                    </div>
                    <div>
                        <DataRow label="LAB" value="13, 17, -13" />
                        <DataRow label="XYZ" value="2, 2, 3" />
                        <DataRow label="LCH" value="13, 21, 322" />
                        <DataRow label="LUV" value="13, 8, -13" />
                        <DataRow label="HWB" value="291, 10, 80" />
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
};

const DataRow = ({ label, value }) => (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 0', borderBottom: '1px solid #eee', fontSize: '14px' }}>
        <span style={{ fontWeight: '700' }}>{label}</span>
        <span style={{ color: '#666', fontFamily: 'monospace' }}>{value}</span>
    </div>
);

export default ColorDetailPage;