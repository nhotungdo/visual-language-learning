import React, { useEffect, useState } from 'react';
import './SakuraAnimation.css';

const SakuraAnimation = () => {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    // Generate petals with random properties
    const newPetals = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // Random horizontal position
      animationDuration: Math.random() * 5 + 5, // Random fall speed (5s to 10s)
      animationDelay: Math.random() * -10, // Random start time
      size: Math.random() * 10 + 8, // Random size (8px to 18px)
      swayDuration: Math.random() * 2 + 2, // Random sway speed
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="sakura-container">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="petal"
          style={{
            left: `${petal.left}%`,
            width: `${petal.size}px`,
            height: `${petal.size * 1.2}px`,
            animationDuration: `${petal.animationDuration}s, ${petal.swayDuration}s`,
            animationDelay: `${petal.animationDelay}s, 0s`,
          }}
        />
      ))}
    </div>
  );
};

export default SakuraAnimation;
