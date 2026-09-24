'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { FaRocket, FaShieldAlt } from 'react-icons/fa';

// Floating space elements
const SpaceElements = () => {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  
  if (!isDark) return null;
  
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Planet */}
      <motion.div
        className="absolute top-10 right-10 opacity-20"
        animate={{
          y: [0, 20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="w-24 h-24 rounded-full bg-teaching-accent opacity-40 blur-md"></div>
      </motion.div>
      
      {/* Satellite */}
      <motion.div
        className="absolute bottom-20 left-16 opacity-30"
        animate={{
          x: [0, 30, 0],
          rotate: [0, 15, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="w-12 h-4 bg-teaching-primary rounded-full"></div>
        <div className="w-4 h-12 bg-teaching-secondary opacity-70 absolute -right-6 top-0"></div>
      </motion.div>
      
      {/* Stars */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute opacity-60"
          style={{
            top: `${20 + Math.random() * 60}%`,
            left: `${10 + Math.random() * 80}%`,
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
            borderRadius: '50%',
            backgroundColor: 'white',
          }}
          animate={{
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            duration: 2 + Math.random() * 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
};

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="relative">
      <SpaceElements />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
          >
            <span className="block text-gray-900 dark:text-white">Hello, I&apos;m a</span>
            <span className="block max-w-full bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent text-3xl md:text-4xl lg:text-5xl leading-tight whitespace-normal">Science Teacher & Data Explorer</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mt-6 max-w-2xl mx-auto lg:mx-0"
          >
            Since August 2026, I have taught science at Loftis Middle School in
            Hamilton County Schools. With a physics foundation and classroom experience, I
            turn scientific questions into hands-on investigations, immersive
            space missions, and clear visualizations that help students see the
            patterns shaping our world and universe.
          </motion.p>

          {/* Role badges */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-wrap gap-4 mt-6 justify-center lg:justify-start"
          >
            <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
              <FaShieldAlt className="w-5 h-5" aria-hidden="true" />
              <span className="font-medium">Licensed High School Teacher</span>
            </div>
            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
              <span className="text-xl">🚀</span>
              <span className="font-medium">STEM Program Leader</span>
            </div>
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
              <span className="text-xl">📊</span>
              <span className="font-medium">Data Explorer</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4"
          >
            <Link href="#skills" className="cosmic-button bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full">
              View My Skills
            </Link>
            <Link href="#projects" className="px-6 py-2 rounded-full bg-transparent border border-purple-500 dark:border-purple-400 text-purple-600 dark:text-purple-300 font-medium hover:bg-purple-50 dark:hover:bg-space-darker/30 transition-all duration-300">
              Explore My Work
            </Link>
          </motion.div>
        </motion.div>

        {/* Profile Image with Space Effect */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative mx-auto w-64 h-64 md:w-80 md:h-80">
            {/* Glow effect behind image */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-teaching-primary/30 to-teaching-accent/30 blur-xl transform scale-110"></div>
            
            {/* Circular frame */}
            <div className="absolute inset-0 rounded-full border-2 border-teaching-primary/30 dark:border-space-cosmic-blue/50 overflow-hidden">
              <Image
                src="/images/photos/rocketry_challenger.jpeg"
                alt="Fatema Akter Belly"
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 256px, 320px"
                priority
              />
            </div>
            
            {/* Orbiting elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            >
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-4 w-8 h-8 flex items-center justify-center">
                <FaRocket className="text-teaching-primary dark:text-space-cosmic-blue w-6 h-6" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
