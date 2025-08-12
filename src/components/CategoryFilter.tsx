import React from 'react';
import { useTranslation } from 'react-i18next';

interface CategoryFilterProps {
  selectedCategory: 'ALL' | 'FOODS' | 'DRINKS';
  onCategoryChange: (category: 'ALL' | 'FOODS' | 'DRINKS') => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ selectedCategory, onCategoryChange }) => {
  const { t } = useTranslation();

  const categories = [
    { key: 'ALL' as const, label: t('all') },
    { key: 'FOODS' as const, label: t('foods') },
    { key: 'DRINKS' as const, label: t('drinks') },
  ];

  return (
    <div className="flex justify-center mb-6">
      <div className="bg-white rounded-full p-1 shadow-sm border border-gray-200">
        {categories.map((category) => (
          <button
            key={category.key}
            onClick={() => onCategoryChange(category.key)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              selectedCategory === category.key
                ? 'bg-orange-500 text-white shadow-md'
                : 'text-gray-600 hover:text-orange-600 hover:bg-orange-50'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;