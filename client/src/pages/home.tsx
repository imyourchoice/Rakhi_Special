import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type AppState = 'input' | 'photos' | 'greeting';

// Import uploaded images
import image1 from "@assets/e2b4714440e00502024b629b5d4c6152_1754399807621.jpg";
import image2 from "@assets/7f95ac50d1a01f1a1dc7217e2bd5d619_1754399807820.jpg";
import image3 from "@assets/f6e48a5664d59669ee6fcaae57741642_1754399807868.jpg";
import image4 from "@assets/d0360ce230867eb007ee187b212c4e19_1754399807913.jpg";
import image5 from "@assets/003657b11a8207d7efc7ce05d2f9a10d_1754399807969.jpg";
import image6 from "@assets/61333ee497f703da81fa8c66046edc7a_1754399808017.jpg";
import image7 from "@assets/68888e511ceaea36b6347b34eb475931_1754399808070.jpg";
import image9 from "@assets/dc8cd79767ccd6e200dbdec5dae58004_1754399808116.jpg";
import image10 from "@assets/518e6669fffc1d4894de1ffaaa8301e9_1754399808159.jpg";
import image11 from "@assets/60a10b18eee3392f64a81e1b51559b8f_1754399808204.jpg";

const photos = [
  {
    id: 1,
    src: image1,
    alt: "Brother and sister sharing a warm moment",
    className: "w-80 h-64"
  },
  {
    id: 2,
    src: image2,
    alt: "Siblings celebrating together in traditional wear",
    className: "w-72 h-80"
  },
  {
    id: 3,
    src: image3,
    alt: "Evening celebration moment",
    className: "w-76 h-72"
  },
  {
    id: 4,
    src: image4,
    alt: "Playful sibling moment",
    className: "w-84 h-68"
  },
  {
    id: 5,
    src: image5,
    alt: "Traditional celebration with beautiful outfits",
    className: "w-78 h-76"
  },
  {
    id: 6,
    src: image6,
    alt: "Fun sibling bond captured",
    className: "w-80 h-72"
  }
];

const threadCoordinates = [
  { x: 240, y: 200 },
  { x: 960, y: 300 },
  { x: 1680, y: 250 },
  { x: 200, y: 600 },
  { x: 960, y: 700 },
  { x: 1720, y: 650 }
];

function generateThreadPath() {
  let pathData = `M ${threadCoordinates[0].x} ${threadCoordinates[0].y}`;
  
  for (let i = 1; i < threadCoordinates.length; i++) {
    const prev = threadCoordinates[i - 1];
    const curr = threadCoordinates[i];
    const next = threadCoordinates[i + 1];
    
    if (next) {
      const cp1x = prev.x + (curr.x - prev.x) * 0.7;
      const cp1y = prev.y + (curr.y - prev.y) * 0.3;
      const cp2x = curr.x - (next.x - curr.x) * 0.3;
      const cp2y = curr.y - (next.y - curr.y) * 0.3;
      
      pathData += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
    } else {
      pathData += ` L ${curr.x} ${curr.y}`;
    }
  }
  
  return pathData;
}

export default function Home() {
  const [currentState, setCurrentState] = useState<AppState>('input');
  const [userName, setUserName] = useState('');
  const [visiblePhotos, setVisiblePhotos] = useState<number[]>([]);
  const [showThread, setShowThread] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName.trim()) {
      setCurrentState('photos');
      startPhotoAnimation();
    }
  };

  const startPhotoAnimation = () => {
    setShowThread(true);
    
    // Progressive photo animation with increasing speeds
    const delays = [500, 800, 1000, 1100, 1150, 1200];
    
    photos.forEach((photo, index) => {
      setTimeout(() => {
        setVisiblePhotos(prev => [...prev, photo.id]);
        
        // Transition to greeting after last photo
        if (index === photos.length - 1) {
          setTimeout(() => {
            setCurrentState('greeting');
          }, 1500);
        }
      }, delays[index]);
    });
  };

  const resetApp = () => {
    setCurrentState('input');
    setUserName('');
    setVisiblePhotos([]);
    setShowThread(false);
  };

  const getBounceAnimation = (index: number) => {
    if (index < 2) return 'animate-bounce-slow';
    if (index < 4) return 'animate-bounce-medium';
    return 'animate-bounce-fast';
  };

  return (
    <div className="bg-black text-white min-h-screen font-montserrat overflow-x-hidden">
      <AnimatePresence mode="wait">
        {currentState === 'input' && (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center px-4"
          >
            <div className="text-center max-w-md w-full">
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="font-playfair text-4xl md:text-5xl lg:text-6xl mb-4 text-white font-light"
              >
                Raksha Bandhan
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-gray-300 mb-8 font-light text-lg"
              >
                Enter your name to create a personalized greeting
              </motion.p>
              <motion.form 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <Input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-6 py-4 bg-transparent border-2 border-white/30 rounded-lg text-white placeholder-gray-400 text-center text-xl font-light input-glow focus:outline-none focus:border-white transition-all duration-300"
                  maxLength={50}
                  autoFocus
                />
                <Button
                  type="submit"
                  className="w-full px-8 py-4 bg-white text-black rounded-lg text-lg font-medium transition-all duration-300 hover:bg-white/90 hover:scale-105 active:scale-95"
                >
                  Enter
                </Button>
              </motion.form>
            </div>
          </motion.div>
        )}

        {currentState === 'photos' && (
          <motion.div
            key="photos"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8 }}
            className="min-h-screen relative overflow-hidden px-4 py-8"
          >
            {/* Thread SVG */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 1920 1080">
              <motion.path
                d={generateThreadPath()}
                stroke="#F8F8F8"
                strokeWidth="2"
                fill="none"
                className="filter drop-shadow-sm"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: showThread ? 1 : 0, opacity: showThread ? 1 : 0 }}
                transition={{ duration: 1, ease: "easeInOut" }}
              />
            </svg>

            {/* Photo Grid */}
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center justify-items-center">
                {photos.map((photo, index) => (
                  <motion.div
                    key={photo.id}
                    initial={{ opacity: 0, scale: 0.3, y: -30 }}
                    animate={visiblePhotos.includes(photo.id) ? {
                      opacity: 1,
                      scale: [0.3, 1.05, 0.95, 1],
                      y: [30, 0, 0, 0]
                    } : {}}
                    transition={{
                      duration: index < 2 ? 0.8 : index < 4 ? 0.5 : 0.3,
                      ease: "easeOut",
                      times: [0, 0.5, 0.7, 1]
                    }}
                    whileHover={{ scale: 1.05 }}
                    className={`photo-container ${photo.className} relative overflow-hidden rounded-xl shadow-2xl`}
                  >
                    <motion.img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                      whileHover={{ scale: 1.1 }}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {currentState === 'greeting' && (
          <motion.div
            key="greeting"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="min-h-screen flex items-center justify-center px-4 py-8"
          >
            <div className="text-center max-w-4xl w-full space-y-8">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="font-playfair text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white leading-tight"
              >
                Happy Raksha Bandhan,
                <br />
                <span className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl">
                  {userName}
                </span>
              </motion.h1>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="max-w-3xl mx-auto"
              >
                <p className="text-gray-300 text-xl md:text-2xl font-light leading-relaxed italic">
                  "A bond woven with love, laughter, and lifelong memories."
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="pt-8"
              >
                <Button
                  onClick={resetApp}
                  variant="outline"
                  className="px-8 py-3 border-2 border-white/30 text-white bg-transparent rounded-lg hover:bg-white hover:text-black transition-all duration-300 font-light"
                >
                  Create Another Greeting
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
