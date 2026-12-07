// src/components/home/CosmicTimeline.tsx
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import React from 'react';

// Fatema's education and professional experience
const timelineData = [
  {
    year: 'Aug 2026 - Present',
    title: 'Science Teacher',
    organization: 'Hamilton County Schools (Loftis Middle School)',
    description: '6th grade science with hands-on, inquiry-based labs',
    logoSrc: '/images/logos/loftis-middle-school.png',
    logoAlt: 'Loftis Middle School logo'
  },
  {
    year: 'Mar 2026 - May 2026',
    title: 'Student Teacher',
    organization: 'Red Bank High School',
    description: 'Environmental Science and Physics student teaching',
    logoSrc: '/images/logos/red-bank-high-school.png',
    logoAlt: 'Red Bank High School logo'
  },
  {
    year: 'Jan 2026 - May 2026',
    title: 'Graduate Research Assistant',
    organization: 'UTC Education Department',
    description: 'Behavior support research and STEM education manuscripts',
    logoSrc: '/images/logos/UTC.jpg',
    logoAlt: 'University of Tennessee at Chattanooga logo',
    nodeClassName: 'h-12 w-24 rounded-xl p-1.5',
    mobileNodeClassName: 'h-10 w-20 rounded-xl p-1.5',
    logoPanelClass: 'overflow-hidden rounded-lg bg-white p-0.5',
    logoImageClass: 'h-full w-full object-contain'
  },
  {
    year: 'Jan 2026 - Mar 2026',
    title: 'Student Teacher',
    organization: 'Normal Park Museum Magnet',
    description: 'Concluded seventh-grade Science student teaching',
    logoSrc: '/images/logos/normal-park-museum-magnet.png',
    logoAlt: 'Normal Park Museum Magnet logo',
    logoPanelClass: 'bg-[#094770]'
  },
  {
    year: 'Aug 2024 - Dec 2025',
    title: 'Graduate Teaching Assistant',
    organization: 'Challenger STEM Learning Center',
    description: 'Program Leader for space missions and STEM learning; summer camp instructor (Jul 2026)',
    logoSrc: '/images/logos/challenger.jpg',
    logoAlt: 'Challenger STEM Learning Center logo'
  },
  {
    year: 'Aug 2024 - May 2026',
    title: 'Master in Education',
    organization: 'University of Tennessee Chattanooga',
    description: 'Completed May 2026 | GPA: 4.00/4.00 | High school teaching licensure',
    logoSrc: '/images/logos/UTC.jpg',
    logoAlt: 'University of Tennessee at Chattanooga logo',
    nodeClassName: 'h-12 w-24 rounded-xl p-1.5',
    mobileNodeClassName: 'h-10 w-20 rounded-xl p-1.5',
    logoPanelClass: 'overflow-hidden rounded-lg bg-white p-0.5',
    logoImageClass: 'h-full w-full object-contain'
  },
  {
    year: 'Jan - Sep 2025',
    title: 'Vice President',
    organization: 'Royal Bengal Student Association',
    description: 'Led student welfare initiatives',
    logoSrc: '/images/logos/royal-bengal-student-association.svg',
    logoAlt: 'Royal Bengal Student Association badge'
  },
  {
    year: '2022',
    title: 'Teaching Practice',
    organization: 'Kamrunnesa Govt. Girls High School',
    description: 'Taught Physics, Math & Science',
    logoSrc: '/images/logos/kamrunnesa-govt-girls-high-school.svg',
    logoAlt: 'Kamrunnesa Govt. Girls High School badge'
  },
  {
    year: '2022',
    title: 'Bachelor of Education',
    organization: 'Govt. Teachers\' Training College',
    description: 'Major: Mathematics & Physics',
    logoSrc: '/images/logos/teachers-training-college-dhaka.png',
    logoAlt: 'Government Teachers Training College Dhaka logo'
  },
  {
    year: '2018',
    title: 'BSc. in Physics',
    organization: 'University of Dhaka',
    description: 'GPA: 3.22/4.00',
    logoSrc: '/images/logos/university-of-dhaka.png',
    logoAlt: 'University of Dhaka logo'
  }
];

const desktopRowCount = 2;
const itemsPerRow = Math.ceil(timelineData.length / desktopRowCount);
const timelineRows = Array.from(
  { length: desktopRowCount },
  (_, rowIndex) => timelineData.slice(rowIndex * itemsPerRow, (rowIndex + 1) * itemsPerRow)
).filter((rowItems) => rowItems.length > 0);

export default function CosmicTimeline() {
  return (
    <div className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h2 className="space-title text-3xl font-bold mb-4">
          Academic & Professional Journey
        </h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          My educational background and professional experiences in teaching and leadership roles.
        </p>
      </motion.div>

      {/* Horizontal Timeline - Desktop (md and larger) */}
      <div className="hidden md:block relative max-w-7xl mx-auto">
        {timelineRows.map((rowItems, rowIndex) => {
          const isReversed = rowIndex % 2 === 1;
          const displayedItems = isReversed ? [...rowItems].reverse() : rowItems;
          const lineClass = isReversed
            ? 'absolute top-16 left-4 right-4 h-1.5 bg-gradient-to-l from-teaching-primary via-teaching-secondary to-teaching-accent opacity-60'
            : 'absolute top-16 left-4 right-4 h-1.5 bg-gradient-to-r from-teaching-primary via-teaching-secondary to-teaching-accent opacity-60';

          return (
            <React.Fragment key={`timeline-row-${rowIndex}`}>
              <div className={rowIndex < timelineRows.length - 1 ? 'relative mb-8' : 'relative'}>
                {/* Horizontal timeline line */}
                <div className={lineClass}></div>

                {/* Timeline entries */}
                <div
                  className="grid gap-3 px-4"
                  style={{ gridTemplateColumns: `repeat(${displayedItems.length}, minmax(0, 1fr))` }}
                >
                  {displayedItems.map((item, index) => (
                    <motion.div
                      key={`row-${rowIndex}-${item.organization}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: (rowIndex * itemsPerRow + index) * 0.1, duration: 0.5 }}
                      className="relative flex flex-col items-center px-2"
                    >
                      {/* Timeline node */}
                      <div
                        className={`absolute top-16 z-10 flex -translate-y-1/2 items-center justify-center border-2 border-teaching-primary/20 bg-white shadow-lg dark:border-teaching-secondary/20 ${
                          item.nodeClassName ?? 'h-12 w-14 rounded-2xl p-2'
                        }`}
                      >
                        <div className={`flex h-full w-full items-center justify-center rounded-xl p-1 ${item.logoPanelClass ?? ''}`}>
                          <Image
                            src={item.logoSrc}
                            alt={item.logoAlt}
                            width={64}
                            height={40}
                            className={item.logoImageClass ?? 'max-h-8 w-auto object-contain'}
                          />
                        </div>
                      </div>

                      {/* Year indicator above */}
                      <div className="mb-12 min-h-[34px] flex items-center">
                        <span className="inline-flex min-h-[30px] items-center px-2 py-1 rounded-full text-[11px] leading-tight text-center font-medium bg-teaching-primary/10 text-teaching-primary dark:bg-teaching-primary/20 dark:text-teaching-secondary border border-teaching-primary/20">
                          {item.year}
                        </span>
                      </div>

                      {/* Content card below */}
                      <motion.div
                        whileHover={{ scale: 1.03, y: -3 }}
                        className="cosmic-card group mt-10 w-full border border-teaching-primary/10 !p-4 text-center shadow-sm transition-all duration-300 hover:shadow-md dark:border-teaching-secondary/10"
                      >
                        <h3 className="mb-2 text-[12px] leading-snug font-semibold text-gray-900 dark:text-white">
                          {item.organization}
                        </h3>
                        <p className="mb-1 text-[11px] font-semibold leading-snug text-teaching-primary dark:text-teaching-secondary">
                          {item.title}
                        </p>
                        <p className="text-[11px] leading-snug text-gray-600 dark:text-gray-300">
                          {item.description}
                        </p>
                      </motion.div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {rowIndex < timelineRows.length - 1 && (
                <div className={`flex ${isReversed ? 'justify-start pl-8' : 'justify-end pr-8'} mb-2`}>
                  <div className="w-1.5 h-8 bg-gradient-to-b from-teaching-accent to-teaching-primary opacity-60"></div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Vertical Timeline - Mobile */}
      <div className="md:hidden relative max-w-md mx-auto">
        <div className="absolute left-4 top-0 bottom-0 w-1.5 bg-gradient-to-b from-teaching-primary via-teaching-secondary to-teaching-accent opacity-60"></div>
        
        {timelineData.map((item, index) => (
          <motion.div
            key={`mobile-${index}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="relative flex items-start mb-6 pl-12"
          >
            <div
              className={`absolute left-4 top-4 z-10 flex -translate-x-1/2 items-center justify-center border-2 border-teaching-primary/20 bg-white shadow-lg dark:border-teaching-secondary/20 ${
                item.mobileNodeClassName ?? 'h-11 w-11 rounded-xl p-1.5'
              }`}
            >
              <div className={`flex h-full w-full items-center justify-center rounded-lg p-1 ${item.logoPanelClass ?? ''}`}>
                <Image
                  src={item.logoSrc}
                  alt={item.logoAlt}
                  width={40}
                  height={40}
                  className={item.logoImageClass ?? 'max-h-8 w-auto object-contain'}
                />
              </div>
            </div>
            
            <motion.div
              whileHover={{ scale: 1.02, x: 3 }}
              className="cosmic-card group w-full border border-teaching-primary/10 text-center shadow-sm"
            >
              <span className="mb-2 inline-block px-2 py-1 rounded-full text-xs font-medium bg-teaching-primary/10 text-teaching-primary dark:bg-teaching-primary/20 dark:text-teaching-secondary">
                {item.year}
              </span>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                {item.organization}
              </h3>
              <p className="mb-1 text-xs font-semibold text-teaching-primary dark:text-teaching-secondary">
                {item.title}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-300">
                {item.description}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
