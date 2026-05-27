import React, { useEffect, useState } from 'react';

export default function Confetti() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const colors = ['#8b5cf6', '#6366f1', '#10b981', '#ec4899', '#f59e0b', '#f43f5e'];
    const newParticles = Array.from({ length: 120 }).map((_, idx) => {
      const left = Math.random() * 100; // random horizontal position
      const size = Math.random() * 12 + 6; // random size
      const delay = Math.random() * 3; // random start time delay
      const duration = Math.random() * 2 + 2; // random fall time duration
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      return {
        id: idx,
        style: {
          left: `${left}%`,
          width: `${size}px`,
          height: `${size}px`,
          backgroundColor: color,
          animationDelay: `${delay}s`,
          animationDuration: `${duration}s`,
          transform: `rotate(${Math.random() * 360}deg)`
        }
      };
    });
    setParticles(newParticles);
  }, []);

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 100, overflow: 'hidden' }}>
      {particles.map((p) => (
        <span key={p.id} className="confetti-particle" style={p.style} />
      ))}
    </div>
  );
}
