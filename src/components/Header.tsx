import React from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Utensils } from 'lucide-react';

const Header: React.FC = () => {
  const { t } = useTranslation();

  return (
    <header className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-center mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Utensils size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{t('summer_vibe')}</h1>
              <div className="flex items-center gap-1 text-orange-100 text-sm">
                <MapPin size={14} />
                <span>{t('yaoundé_cameroon')}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-2">{t('menu')}</h2>
          <p className="text-orange-100 text-sm">
            {t('scan_qr')}
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;