import React from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Minus } from 'lucide-react';
import { MenuItem } from '../data/menuData';

interface MenuItemCardProps {
  item: MenuItem;
  quantity: number;
  onQuantityChange: (id: string, quantity: number) => void;
}

const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, quantity, onQuantityChange }) => {
  const { i18n, t } = useTranslation();
  const currentLang = i18n.language as 'en' | 'fr';

  const handleIncrement = () => {
    onQuantityChange(item.id, quantity + 1);
  };

  const handleDecrement = () => {
    if (quantity > 0) {
      onQuantityChange(item.id, quantity - 1);
    }
  };

  const formatPrice = (price: number) => {
    return `${price.toLocaleString()} ${t('xaf')}`;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name[currentLang]}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="mb-3">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {item.name[currentLang]}
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            {item.description[currentLang]}
          </p>
        </div>

        {/* Price and Quantity Controls */}
        <div className="flex items-center justify-between">
          <div className="text-lg font-bold text-orange-600">
            {formatPrice(item.price)}
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleDecrement}
              disabled={quantity === 0}
              className="w-8 h-8 rounded-full bg-gray-100 hover:bg-orange-100 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-all duration-200 hover:scale-105"
            >
              <Minus size={16} className="text-gray-600 hover:text-orange-600" />
            </button>
            
            <span className="w-8 text-center font-semibold text-gray-900">
              {quantity}
            </span>
            
            <button
              onClick={handleIncrement}
              className="w-8 h-8 rounded-full bg-orange-100 hover:bg-orange-200 flex items-center justify-center transition-all duration-200 hover:scale-105"
            >
              <Plus size={16} className="text-orange-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuItemCard;