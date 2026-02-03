'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { FiSun, FiMoon, FiMail } from 'react-icons/fi';
import { FaChalkboardTeacher, FaRocket, FaLinkedin, FaLaptopCode, FaBriefcase } from 'react-icons/fa';
import { useTheme } from 'next-themes';

const navigation = [
  { name: 'Home', href: '#home', icon: FaRocket },
  { name: 'Experience', href: '#experience', icon: FaBriefcase },
  { name: 'Teaching', href: '#teaching', icon: FaChalkboardTeacher },
  { name: 'Projects', href: '#projects', icon: FaRocket },
  { name: 'Skills', href: '#skills', icon: FaLaptopCode },
];

const socialLinks = [
  {
    icon: FaLinkedin,
    href: 'https://www.linkedin.com/in/fatema-akter-belly-6964422a2/',
    label: 'LinkedIn'
  },
  {
    icon: FiMail,
    href: 'mailto:akter.fatema.sb@gmail.com',
    label: 'Email'
  }
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mounted, setMounted] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 10);
    
    // Determine active section based on scroll position
    const sections = navigation.map(item => item.href.replace('#', ''));
    const scrollPosition = window.scrollY + 100; // Offset for header height
    
    for (let i = sections.length - 1; i >= 0; i--) {
      const section = document.getElementById(sections[i]);
      if (section && section.offsetTop <= scrollPosition) {
        setActiveSection(sections[i]);
        break;
      }
    }
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      
      setActiveSection(targetId);
      setIsMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    setMounted(true);
    handleScroll(); // Set initial active section
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const toggleTheme = () => {
    const nextTheme = resolvedTheme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  };

  if (!mounted) {
    return null;
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
            ${isScrolled 
              ? 'bg-white/80 dark:bg-space-dark/80 backdrop-blur-md shadow-md' 
              : 'bg-white dark:bg-space-dark'}`}>
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex h-16 items-center justify-between">
      {/* Logo/Brand with Social Links */}
      <div className="flex items-center space-x-2 sm:space-x-4">
      <Link 
        href="/" 
        className="text-lg sm:text-xl lg:text-2xl font-bold
                  text-space-purple dark:text-space-cosmic-blue
                  transition-colors duration-300 whitespace-nowrap"
      >
        Fatema Akter Belly
      </Link>

      {/* Social Links */}
      <div className="flex items-center space-x-0.5 sm:space-x-1 pl-2 sm:pl-4 border-l border-gray-200 dark:border-gray-700">
      {socialLinks.map(({ icon: Icon, href, label }) => (
      <a
        key={href}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="p-1 sm:p-1.5 text-gray-600 hover:text-gray-900 dark:text-gray-300 
                  dark:hover:text-white transition-colors duration-300
                  hover:bg-gray-100 dark:hover:bg-space-dark rounded-md"
        aria-label={label}
      >
        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
      </a>
      ))}
      </div>
      </div>
          
          {/* Desktop Navigation */}
          <div className="hidden sm:flex sm:items-center sm:space-x-4">
            {navigation.map((item) => {
              const Icon = item.icon;
              const sectionId = item.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-300 flex items-center space-x-1 cursor-pointer
                  ${
                    isActive
                      ? 'bg-gradient-to-r from-teaching-primary to-teaching-secondary text-white dark:text-white'
                      : 'text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-space-darker/50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </a>
              );
            })}
            
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-100 dark:bg-space-darker
                       text-gray-900 dark:text-white 
                       hover:bg-gray-200 dark:hover:bg-space-purple/20 
                       transition-colors duration-300"
              aria-label="Toggle theme"
            >
              {resolvedTheme === 'dark' ? (
                <FiSun className="w-5 h-5" />
              ) : (
                <FiMoon className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          <div className="flex sm:hidden items-center space-x-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-space-darker/50
                       transition-colors duration-300"
              aria-label="Toggle theme"
            >
              {resolvedTheme === 'dark' ? (
                <FiSun className="w-5 h-5" />
              ) : (
                <FiMoon className="w-5 h-5" />
              )}
            </button>
            
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-900 dark:text-white"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="sm:hidden">
            <div className="space-y-1 pb-3 pt-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const sectionId = item.href.replace('#', '');
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => scrollToSection(e, item.href)}
                    className={`flex items-center space-x-2 px-3 py-2 text-base font-medium rounded-md transition-colors duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-gradient-to-r from-teaching-primary to-teaching-secondary text-white'
                        : 'text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-space-darker/50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}