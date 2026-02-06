'use client';

import InteractiveBirthdayScene from './components/InteractiveBirthdayScene';
import Confetti from './components/Confetti';
import ImageUploader from './components/ImageUploader';
import { useState } from 'react';

export default function Home() {
  const [showConfetti, setShowConfetti] = useState(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const imgUrl = 'https://scontent.fsgn5-12.fna.fbcdn.net/v/t39.30808-6/625780550_1723686171949564_382768769605367401_n.jpg?stp=cp6_dst-jpg_p526x296_tt6&_nc_cat=103&ccb=1-7&_nc_sid=6ee11a&_nc_ohc=tYbTtwRf-JQQ7kNvwFNallu&_nc_oc=AdkFH3iHb8bgJflHuL1jSzfraPvRzVZQ_F618GI9FxHl0CHKmU4vjWb1KEMgB9iC1U7p2v267zfDw2z8gXtF_FLX&_nc_zt=23&_nc_ht=scontent.fsgn5-12.fna&_nc_gid=Udn5D-r2n6SXRHSsD_dd6g&oh=00_Afv6IhQiaHWZ4BNUQa0P-7JgQ2ZRzWfuW_IPiqNoMOgmhA&oe=698B52B5'
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-300 via-pink-200 to-blue-300">
      {showConfetti && <Confetti />}

      <div className="flex flex-col lg:flex-row gap-6 h-screen lg:h-auto lg:min-h-screen">
        {/* 3D Interactive Scene - Left Side */}
        <div className="w-full h-1/2 lg:h-screen">
          <InteractiveBirthdayScene imageUrl={imgUrl || undefined} />
        </div>

        {/* Control Panel - Right Side */}
      </div>
    </div>
  );
}
