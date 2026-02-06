'use client';

import { useEffect, useState } from 'react';

type ConfettiItem = {
  id: string;
  left: number;
  delay: number;
  duration: number;
  size: number;
  color: string;
  startTime: number;
};

export default function Confetti() {
  const [confettis, setConfettis] = useState<ConfettiItem[]>([]);

  const generateConfetti = () => {
    const items = Array.from({ length: 50 }).map((_, i) => ({
      id: `${Date.now()}-${Math.random()}-${i}`,
      left: Math.random() * 100,
      delay: Math.random() * 0.3,
      duration: 2 + Math.random(),
      size: 8 + Math.random() * 8,
      color: ['#FF1493', '#FFB6C1', '#FFA500', '#FFD700', '#FF69B4', '#87CEEB', '#98FB98'][
        Math.floor(Math.random() * 7)
      ],
      startTime: Date.now(),
    }));

    setConfettis(prev => [...prev, ...items]);

    // Auto remove confetti sau khi animation hoàn thành
    setTimeout(() => {
      setConfettis(prev => 
        prev.filter(c => c.startTime > Date.now() - 4000)
      );
    }, 3000);
  };

  useEffect(() => {
    // Trigger confetti khi page load
    generateConfetti();

    // Listen vào cake click event
    const handleCakeClick = () => {
      generateConfetti();
    };

    window.addEventListener('cakeClicked', handleCakeClick);

    return () => {
      window.removeEventListener('cakeClicked', handleCakeClick);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {confettis.map((confetti) => (
        <div
          key={confetti.id}
          className="absolute"
          style={{
            left: `${confetti.left}%`,
            top: '-10px',
            width: `${confetti.size}px`,
            height: `${confetti.size}px`,
            backgroundColor: confetti.color,
            borderRadius: '50%',
            animation: `fall ${confetti.duration}s linear forwards`,
            animationDelay: `${confetti.delay}s`,
            boxShadow: `0 0 ${confetti.size / 2}px ${confetti.color}`,
          }}
        />
      ))}

      <style>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
