import React from 'react';
import { useTranslation } from 'react-i18next';
import { ShoppingCart } from 'lucide-react';

interface TotalSummaryProps {
  totalPrice: number;
  totalItems: number;
}

const TotalSummary: React.FC<TotalSummaryProps> = ({ totalPrice, totalItems }) => {
  const { t } = useTranslation();

  const formatPrice = (price: number) => {
    return `${price.toLocaleString()} ${t('xaf')}`;
  };

  if (totalItems === 0) {
    return (
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg p-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 text-gray-500 mb-1">
            <ShoppingCart size={20} />
            <span className="font-medium">{t('no_items')}</span>
          </div>
          <p className="text-sm text-gray-400">{t('add_items')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
              <ShoppingCart size={20} className="text-orange-600" />
            </div>
            <div>
              <div className="font-semibold text-gray-900">
                {totalItems} {t('items_selected')}
              </div>
              <div className="text-sm text-gray-500">
                {t('total')}: {formatPrice(totalPrice)}
              </div>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-2xl font-bold text-orange-600">
              {formatPrice(totalPrice)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TotalSummary;