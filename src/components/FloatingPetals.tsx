import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface Petal {
  id: number;
  x: number;
  size: number;
  rotation: number;
  duration: number;
  delay: number;
  color: string;
  drift: number;
}

export const FloatingPetals: React.FC = () => {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    const colors = ['#FFFFFF', '#FFFDF8', '#FFF8F5'];
    const newPetals = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 15 + 20,
      rotation: Math.random() * 360,
      duration: Math.random() * 15 + 20,
      delay: Math.random() * 20,
      color: colors[Math.floor(Math.random() * colors.length)],
      drift: Math.random() * 40 - 20,
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-40">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute"
          style={{ color: petal.color }}
          initial={{
            x: `${petal.x}vw`,
            y: '-10vh',
            rotate: petal.rotation,
            opacity: 0
          }}
          animate={{
            y: '110vh',
            x: `${petal.x + petal.drift}vw`,
            rotate: petal.rotation + 720,
            opacity: [0, 0.8, 0.8, 0]
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: "linear"
          }}
        >
          <img
            src="/White Jasmine Bloom on Transparency.png"
            alt=""
            width={petal.size}
            height={petal.size}
            style={{ width: petal.size, height: petal.size, objectFit: 'contain', filter: 'drop-shadow(0 0 4px rgba(183, 110, 121, 0.6))' }}
          />
        </motion.div>
      ))}
    </div>
  );
};
