import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Gift } from 'lucide-react';

// Import uploaded images
import image1 from "@assets/e2b4714440e00502024b629b5d4c6152_1754399807621.jpg";
import image2 from "@assets/7f95ac50d1a01f1a1dc7217e2bd5d619_1754399807820.jpg";
import image3 from "@assets/f6e48a5664d59669ee6fcaae57741642_1754399807868.jpg";
import image4 from "@assets/d0360ce230867eb007ee187b212c4e19_1754399807913.jpg";
import image5 from "@assets/003657b11a8207d7efc7ce05d2f9a10d_1754399807969.jpg";
import image6 from "@assets/61333ee497f703da81fa8c66046edc7a_1754399808017.jpg";

const photos = [
  { id: 1, src: image1, alt: "Rakhi Photo 1" },
  { id: 2, src: image2, alt: "Rakhi Photo 2" },
  { id: 3, src: image3, alt: "Rakhi Photo 3" },
  { id: 4, src: image4, alt: "Rakhi Photo 4" },
  { id: 5, src: image5, alt: "Rakhi Photo 5" },
  { id: 6, src: image6, alt: "Rakhi Photo 6" }
];

const brotherQuotes = [
  "Bhai ka pyaar hai ek shield, jo hamesha protect karta hai! 💪",
  "Brother ho toh aisa, jo har mushkil mein saath khada ho! 🤝",
  "Bhai bhai hota hai, dost nahi... bond hai ye lifelong! ❤️",
  "My bhai is my superhero, without cape but with endless love! 🦸‍♂️",
  "Brother ka support hai toh life mein koi tension nahi! 😎",
  "Bhai se fight bhi ho, but love kabhi kam nahi hota! 💕",
  "Rakhi ka thread weak hai, but bhai-behan ka bond unbreakable! 🧵",
  "Brother means having a built-in best friend for life! 👬",
  "Bhai ho toh aise, jo sister ki har wish puri kare! ✨",
  "My brother, my protector, my forever cheerleader! 📣"
];

const sisterQuotes = [
  "Sister ka love hai unconditional, jo kabhi khatam nahi hota! 💝",
  "Behan ho toh aisi, jo life mein colors bharti rahe! 🌈",
  "Sister means endless gossip sessions and shared secrets! 🤫",
  "Behan behen hoti hai, dost se bhi zyada special! 👑",
  "My sister is my partner in crime and my biggest supporter! 🤗",
  "Sister ka bond hai magical, jo time ke saath strong hota hai! ✨",
  "Behan se ladayi bhi ho, but love always wins at the end! 💕",
  "Sister ki care hai ek blessing, jo life beautiful banati hai! 🌸",
  "My sister, my confidant, my forever companion! 👭",
  "Behan ka protection hai invisible, but always felt in heart! 💖"
];

type AppState = 'input' | 'loading' | 'photos' | 'greeting';
type RelationType = 'brother' | 'sister';

export default function Home() {
  const [myName, setMyName] = useState('');
  const [siblingName, setSiblingName] = useState('');
  const [relation, setRelation] = useState<RelationType>('sister');
  const [currentState, setCurrentState] = useState<AppState>('input');
  const [visiblePhotos, setVisiblePhotos] = useState<number[]>([]);
  const [selectedQuote, setSelectedQuote] = useState('');
  const [showFallingPhotos, setShowFallingPhotos] = useState(false);
  const [showHeartAnimation, setShowHeartAnimation] = useState(false);



  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (myName.trim() && siblingName.trim()) {
      // Select random quote based on relation (opposite logic for greeting context)
      const quotes = relation === 'brother' ? sisterQuotes : brotherQuotes;
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setSelectedQuote(randomQuote);
      
      setCurrentState('loading');
      
      // Start heart animation immediately
      setShowHeartAnimation(true);
      
      // Show loading for 6 seconds, then photos
      setTimeout(() => {
        setCurrentState('photos');
        startPhotoSequence();
      }, 6000);
    }
  };

  const startPhotoSequence = () => {
    // Show photos one by one with slower timing (8 seconds total)
    photos.forEach((photo, index) => {
      setTimeout(() => {
        setVisiblePhotos(prev => [...prev, photo.id]);
      }, index * 800); // Slower photo appearance
    });

    // After all photos are shown, wait 3 seconds then fade to greeting
    setTimeout(() => {
      setCurrentState('greeting');
      // Trigger falling photos animation 1 second after greeting appears
      setTimeout(() => {
        setShowFallingPhotos(true);
      }, 1000);
    }, photos.length * 800 + 3000); // 8 seconds total for photos
  };

  const resetApp = () => {
    setCurrentState('input');
    setMyName('');
    setSiblingName('');
    setRelation('sister');
    setVisiblePhotos([]);
    setSelectedQuote('');
    setShowFallingPhotos(false);
    setShowHeartAnimation(false);
  };

  // Generate falling photos with random positions and timing
  const generateFallingPhotos = () => {
    return photos.map((photo, index) => ({
      ...photo,
      delay: Math.random() * 2, // Random delay up to 2 seconds
      left: Math.random() * 80 + 10, // Random horizontal position (10% to 90%)
      duration: 3 + Math.random() * 2, // Random fall duration (3-5 seconds)
      rotation: Math.random() * 360, // Random rotation
      size: 40 + Math.random() * 20, // Random size (40-60px)
    }));
  };

  return (
    <div className="bg-black text-white min-h-screen font-montserrat relative">

      <AnimatePresence mode="wait">
        {/* Input Screen */}
        {currentState === 'input' && (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center px-4"
          >
            <div className="text-center max-w-md w-full space-y-8">
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="font-playfair text-4xl md:text-5xl text-pink-400 font-bold mb-12"
              >
                Raksha Bandhan
              </motion.h1>
              
              <motion.form 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <Input
                  type="text"
                  value={myName}
                  onChange={(e) => setMyName(e.target.value)}
                  placeholder="Enter Your Name"
                  className="w-full px-6 py-4 bg-transparent border-2 border-pink-400 rounded-full text-white placeholder-gray-400 text-center text-lg font-light focus:outline-none focus:border-pink-300 transition-all duration-300"
                  maxLength={50}
                  autoFocus
                />
                
                <Input
                  type="text"
                  value={siblingName}
                  onChange={(e) => setSiblingName(e.target.value)}
                  placeholder={`Enter Your ${relation === 'brother' ? 'Brother' : 'Sister'}'s Name`}
                  className="w-full px-6 py-4 bg-transparent border-2 border-pink-400 rounded-full text-white placeholder-gray-400 text-center text-lg font-light focus:outline-none focus:border-pink-300 transition-all duration-300"
                  maxLength={50}
                />
                
                {/* Brother/Sister Toggle */}
                <div className="flex items-center justify-center space-x-4 py-4">
                  <span className={`text-lg ${relation === 'brother' ? 'text-white' : 'text-gray-500'}`}>
                    Brother
                  </span>
                  <button
                    type="button"
                    onClick={() => setRelation(relation === 'brother' ? 'sister' : 'brother')}
                    className="relative w-14 h-7 bg-pink-500 rounded-full transition-all duration-300 focus:outline-none"
                  >
                    <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform duration-300 ${
                      relation === 'sister' ? 'translate-x-8' : 'translate-x-1'
                    }`} />
                  </button>
                  <span className={`text-lg ${relation === 'sister' ? 'text-white' : 'text-gray-500'}`}>
                    Sister
                  </span>
                </div>
                
                <Button
                  type="submit"
                  className="w-full px-8 py-4 bg-pink-500 text-white rounded-full text-lg font-medium transition-all duration-300 hover:bg-pink-600 hover:scale-105 active:scale-95"
                >
                  Enter
                </Button>
              </motion.form>
            </div>
          </motion.div>
        )}

        {/* Loading Screen with Heart Animation */}
        {currentState === 'loading' && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
          >
            <div className="text-center space-y-12 relative z-10">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl md:text-3xl text-pink-400 font-light"
              >
                Creating your special bond...
              </motion.h2>
              
              {/* Names morphing to heart animation */}
              <div className="relative w-96 h-80 mx-auto">
                <svg width="400" height="320" viewBox="0 0 400 320" className="absolute inset-0">
                  <defs>
                    <linearGradient id="heartThreadGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ec4899" />
                      <stop offset="50%" stopColor="#f97316" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                  
                  {/* Left name morphing through stages */}
                  <motion.text
                    x="80"
                    y="80"
                    className="text-2xl font-bold fill-pink-300"
                    initial={{ opacity: 0 }}
                    animate={{ 
                      opacity: [0, 1, 1, 0],
                      scaleX: [1, 1, 0.1, 0],
                      scaleY: [1, 1, 8, 0]
                    }}
                    transition={{ 
                      duration: 2,
                      times: [0, 0.3, 0.7, 1],
                      ease: "easeInOut"
                    }}
                  >
                    {myName}
                  </motion.text>
                  
                  {/* Right name morphing through stages */}
                  <motion.text
                    x="240"
                    y="80"
                    className="text-2xl font-bold fill-pink-300"
                    initial={{ opacity: 0 }}
                    animate={{ 
                      opacity: [0, 1, 1, 0],
                      scaleX: [1, 1, 0.1, 0],
                      scaleY: [1, 1, 8, 0]
                    }}
                    transition={{ 
                      duration: 2,
                      delay: 0.2,
                      times: [0, 0.3, 0.7, 1],
                      ease: "easeInOut"
                    }}
                  >
                    {siblingName}
                  </motion.text>
                  
                  {/* Lines appearing from morphed names */}
                  <motion.line
                    x1="100"
                    y1="80"
                    x2="140"
                    y2="80"
                    stroke="#ec4899"
                    strokeWidth="3"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 1.5, ease: "easeOut" }}
                  />
                  
                  <motion.line
                    x1="260"
                    y1="80"
                    x2="300"
                    y2="80"
                    stroke="#ec4899"
                    strokeWidth="3"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 1.7, ease: "easeOut" }}
                  />
                  
                  {/* Lines becoming thread texture */}
                  <motion.line
                    x1="100"
                    y1="80"
                    x2="140"
                    y2="80"
                    stroke="url(#heartThreadGradient)"
                    strokeWidth="3"
                    strokeDasharray="6,3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 2.5 }}
                  />
                  
                  <motion.line
                    x1="260"
                    y1="80"
                    x2="300"
                    y2="80"
                    stroke="url(#heartThreadGradient)"
                    strokeWidth="3"
                    strokeDasharray="6,3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 2.7 }}
                  />
                  
                  {/* Heart formation from threads */}
                  <motion.path
                    d="M200 160 C180 140, 120 100, 120 70 C120 40, 150 20, 180 40 C190 30, 210 30, 220 40 C250 20, 280 40, 280 70 C280 100, 220 140, 200 160 Z"
                    stroke="url(#heartThreadGradient)"
                    strokeWidth="4"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray="8,4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 2, delay: 3.5, ease: "easeInOut" }}
                  />
                  
                  {/* Inner heart details */}
                  <motion.path
                    d="M200 155 C185 140, 130 105, 130 75 C130 50, 155 30, 180 45 C190 35, 210 35, 220 45 C245 30, 270 50, 270 75 C270 105, 215 140, 200 155"
                    stroke="#f472b6"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray="4,2"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.8 }}
                    transition={{ duration: 1.5, delay: 4.5, ease: "easeInOut" }}
                  />
                  
                  {/* Thread weaving inside heart */}
                  <motion.path
                    d="M170 90 Q200 110, 230 90 M170 110 Q200 130, 230 110 M185 130 Q200 140, 215 130"
                    stroke="#ec4899"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.9 }}
                    transition={{ duration: 1, delay: 5.5, ease: "easeInOut" }}
                  />
                </svg>
                
                {/* Final combined names below heart */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 6, duration: 0.5 }}
                  className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-xl font-medium text-white"
                >
                  {myName} ♥ {siblingName}
                </motion.div>
              </div>
              
              {/* Thread connecting animation */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 5, duration: 1 }}
                className="w-32 h-1 bg-gradient-to-r from-pink-500 to-orange-500 mx-auto rounded-full origin-center"
              />
            </div>
          </motion.div>
        )}

        {/* Photo Collage */}
        {currentState === 'photos' && (
          <motion.div
            key="photos"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.8 }}
            className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden"
          >
            {/* Magic happen text */}
            <motion.h2 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-2xl md:text-3xl text-pink-400 font-light mb-8 text-center"
            >
              Making the magic happen...
            </motion.h2>
            {/* Animated connecting lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 400 600">
              <motion.path
                d="M 150 200 C 200 250, 250 150, 300 200 C 350 250, 200 350, 150 400 C 100 450, 300 450, 300 500"
                stroke="url(#gradient)"
                strokeWidth="2"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.6 }}
                transition={{ duration: 2, delay: 1, ease: "easeInOut" }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ec4899" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#f97316" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8" />
                </linearGradient>
              </defs>
            </svg>

            {/* Photo grid with staggered positions */}
            <div className="relative z-10">
              {photos.map((photo, index) => {
                const positions = [
                  { top: '10%', left: '20%' },
                  { top: '15%', right: '25%' },
                  { top: '40%', left: '15%' },
                  { top: '45%', right: '20%' },
                  { top: '70%', left: '25%' },
                  { top: '75%', right: '15%' }
                ];
                
                return (
                  <motion.div
                    key={photo.id}
                    initial={{ opacity: 0, scale: 0, rotate: -180 }}
                    animate={visiblePhotos.includes(photo.id) ? {
                      opacity: 1,
                      scale: 1,
                      rotate: 0
                    } : {}}
                    transition={{
                      duration: 1.2,
                      delay: index * 0.3,
                      ease: "easeOut"
                    }}
                    className="absolute"
                    style={positions[index]}
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="relative"
                    >
                      <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-3 border-pink-400 shadow-lg shadow-pink-500/30">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      {/* Glowing ring animation */}
                      <motion.div
                        className="absolute inset-0 rounded-full border-2 border-pink-300"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.5, 0.8, 0.5]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: index * 0.3
                        }}
                      />
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>

            {/* Floating particles */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-pink-400 rounded-full opacity-40"
                animate={{
                  x: [0, Math.random() * 200 - 100],
                  y: [0, Math.random() * 200 - 100],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: "easeInOut"
                }}
                style={{
                  left: `${20 + Math.random() * 60}%`,
                  top: `${20 + Math.random() * 60}%`,
                }}
              />
            ))}
          </motion.div>
        )}

        {/* Final Greeting */}
        {currentState === 'greeting' && (
          <motion.div
            key="greeting"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="min-h-screen flex items-center justify-center px-4 py-8 relative overflow-hidden"
          >
            {/* Falling Photos Animation */}
            {showFallingPhotos && (
              <div className="absolute inset-0 pointer-events-none z-10">
                {generateFallingPhotos().map((photo, index) => (
                  <motion.div
                    key={`falling-${photo.id}`}
                    className="absolute"
                    initial={{ 
                      x: `${photo.left}vw`,
                      y: -100,
                      rotate: 0,
                      opacity: 0
                    }}
                    animate={{ 
                      y: '100vh',
                      rotate: photo.rotation,
                      opacity: [0, 1, 1, 0]
                    }}
                    transition={{
                      duration: photo.duration,
                      delay: photo.delay,
                      ease: "easeIn",
                      repeat: Infinity,
                      repeatDelay: 5 + Math.random() * 3 // Random repeat delay
                    }}
                    style={{
                      width: `${photo.size}px`,
                      height: `${photo.size}px`,
                    }}
                  >
                    <img
                      src={photo.src}
                      alt={`Falling memory ${photo.id}`}
                      className="w-full h-full object-cover rounded-lg shadow-lg border-2 border-pink-300/50"
                      style={{
                        filter: 'brightness(0.9) contrast(1.1)'
                      }}
                    />
                  </motion.div>
                ))}
              </div>
            )}
            <div className="text-center max-w-md w-full space-y-8 relative z-20">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="bg-gradient-to-br from-pink-600 to-purple-700 p-8 rounded-3xl shadow-2xl"
              >
                <h1 className="font-playfair text-3xl md:text-4xl text-white font-bold leading-tight">
                  Happy<br />
                  Raksha<br />
                  Bandhan<br />
                  {myName} & {siblingName}!
                </h1>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="space-y-2"
              >
                <p className="text-gray-300 text-lg font-light leading-relaxed text-center px-4">
                  {selectedQuote}
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
              >
                <Button
                  onClick={resetApp}
                  className="px-8 py-3 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition-all duration-300 font-medium"
                >
                  Create Another
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}