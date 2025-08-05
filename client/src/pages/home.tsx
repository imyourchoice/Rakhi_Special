import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Home() {
  const [userName, setUserName] = useState('');
  const [showGreeting, setShowGreeting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName.trim()) {
      setShowGreeting(true);
    }
  };

  const resetApp = () => {
    setShowGreeting(false);
    setUserName('');
  };

  return (
    <div className="bg-black text-white min-h-screen font-montserrat">
      <AnimatePresence mode="wait">
        {!showGreeting ? (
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
        ) : (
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