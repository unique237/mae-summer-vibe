import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronUp } from 'lucide-react';

const FloatingControls: React.FC = () => {
  const { i18n } = useTranslation();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'fr' : 'en';
    i18n.changeLanguage(newLang);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      {/* Language Switcher - Top Right */}
      <div className="fixed right-4 top-20 z-50">
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-2 px-3 py-2 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-orange-300 group"
        >
          <span className="text-sm font-medium group-hover:text-orange-600 transition-colors">
            {i18n.language === 'en' ? '' : ''}
          </span>
          <div className="w-1 h-1 bg-gray-400 rounded-full group-hover:bg-orange-400 transition-colors"></div>
          <span className="text-xs text-gray-500 group-hover:text-orange-500 transition-colors">
            {i18n.language === 'en' ? 'FR' : 'EN'}
          </span>
        </button>
      </div>

      {/* Back to Top Button - Bottom Right */}
      <div className="fixed right-4 bottom-24 z-50">
        <button
          onClick={scrollToTop}
          className={`w-12 h-12 bg-orange-500 hover:bg-orange-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center transform hover:scale-105 ${
            showBackToTop 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-2 pointer-events-none'
          }`}
        >
          <ChevronUp size={20} />
        </button>
      </div>
    </>
  );
};

export default FloatingControls;