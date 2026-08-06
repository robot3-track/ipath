import React from 'react';

export default function MosaicBackground({ color = 'green', children }) {
  const colors = {
    green: {
      bg: 'bg-green-800',
      light: '#2E7D32',
      mid: '#1B5E20',
      dark: '#0D3B0D',
      accent: '#4CAF50',
    },
    blue: {
      bg: 'bg-blue-800',
      light: '#1565C0',
      mid: '#0D47A1',
      dark: '#0A2463',
      accent: '#42A5F5',
    },
  };

  const c = colors[color] || colors.green;

  return (
    <div className={`relative min-h-screen ${c.bg} overflow-hidden`}>
      {/* Isometric mosaic pattern using CSS */}
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: `
          linear-gradient(30deg, ${c.dark} 12%, transparent 12.5%, transparent 87%, ${c.dark} 87.5%, ${c.dark}),
          linear-gradient(150deg, ${c.dark} 12%, transparent 12.5%, transparent 87%, ${c.dark} 87.5%, ${c.dark}),
          linear-gradient(30deg, ${c.dark} 12%, transparent 12.5%, transparent 87%, ${c.dark} 87.5%, ${c.dark}),
          linear-gradient(150deg, ${c.dark} 12%, transparent 12.5%, transparent 87%, ${c.dark} 87.5%, ${c.dark}),
          linear-gradient(60deg, ${c.mid}77 25%, transparent 25.5%, transparent 75%, ${c.mid}77 75%, ${c.mid}77),
          linear-gradient(60deg, ${c.mid}77 25%, transparent 25.5%, transparent 75%, ${c.mid}77 75%, ${c.mid}77)
        `,
        backgroundSize: '80px 140px',
        backgroundPosition: '0 0, 0 0, 40px 70px, 40px 70px, 0 0, 40px 70px',
      }} />
      {/* Additional depth layer */}
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: `
          linear-gradient(45deg, ${c.accent}33 25%, transparent 25%),
          linear-gradient(-45deg, ${c.accent}33 25%, transparent 25%),
          linear-gradient(45deg, transparent 75%, ${c.accent}33 75%),
          linear-gradient(-45deg, transparent 75%, ${c.accent}33 75%)
        `,
        backgroundSize: '60px 60px',
        backgroundPosition: '0 0, 0 30px, 30px -30px, -30px 0px',
      }} />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}