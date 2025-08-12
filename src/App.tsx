import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import FloatingControls from './components/FloatingControls';
import CategoryFilter from './components/CategoryFilter';
import MenuItemCard from './components/MenuItemCard';
import TotalSummary from './components/TotalSummary';
import { menuItems, MenuItem } from './data/menuData';
import './i18n/config';

interface CartItem {
  id: string;
  quantity: number;
}

function App() {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | 'FOODS' | 'DRINKS'>('ALL');
  const [cart, setCart] = useState<Record<string, number>>({});

  // Filter items based on selected category
  const filteredItems = selectedCategory === 'ALL' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  // Handle quantity changes
  const handleQuantityChange = (itemId: string, quantity: number) => {
    if (quantity === 0) {
      const newCart = { ...cart };
      delete newCart[itemId];
      setCart(newCart);
    } else {
      setCart(prev => ({
        ...prev,
        [itemId]: quantity
      }));
    }
  };

  // Calculate totals
  const totalItems = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const totalPrice = Object.entries(cart).reduce((sum, [itemId, quantity]) => {
    const item = menuItems.find(item => item.id === itemId);
    return sum + (item ? item.price * quantity : 0);
  }, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <FloatingControls />
      
      <main className="max-w-6xl mx-auto px-4 py-8">
        <CategoryFilter 
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-24">
          {filteredItems.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              quantity={cart[item.id] || 0}
              onQuantityChange={handleQuantityChange}
            />
          ))}
        </div>
      </main>

      <TotalSummary 
        totalPrice={totalPrice}
        totalItems={totalItems}
      />
    </div>
  );
}

export default App;