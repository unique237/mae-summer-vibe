export interface MenuItem {
  id: string;
  name: {
    en: string;
    fr: string;
  };
  description: {
    en: string;
    fr: string;
  };
  price: number;
  category: 'FOODS' | 'DRINKS';
  image?: string;
}

export const menuItems: MenuItem[] = [
  // FOODS
  {
    id: 'grilled-chicken',
    name: {
      en: 'Grilled Chicken',
      fr: 'Poulet Grillé'
    },
    description: {
      en: 'Tender grilled chicken seasoned with local spices',
      fr: 'Poulet grillé tendre assaisonné aux épices locales'
    },
    price: 2500,
    category: 'FOODS',
    image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 'jollof-rice',
    name: {
      en: 'Jollof Rice',
      fr: 'Riz Jollof'
    },
    description: {
      en: 'Authentic West African jollof rice with vegetables',
      fr: 'Riz jollof authentique d\'Afrique de l\'Ouest aux légumes'
    },
    price: 1500,
    category: 'FOODS',
    image: 'https://images.pexels.com/photos/8879227/pexels-photo-8879227.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 'grilled-fish',
    name: {
      en: 'Grilled Fish',
      fr: 'Poisson Grillé'
    },
    description: {
      en: 'Fresh fish grilled to perfection with herbs',
      fr: 'Poisson frais grillé à la perfection aux herbes'
    },
    price: 3000,
    category: 'FOODS',
    image: 'https://images.pexels.com/photos/725991/pexels-photo-725991.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 'plantain',
    name: {
      en: 'Fried Plantain',
      fr: 'Plantain Frit'
    },
    description: {
      en: 'Sweet fried plantain slices, crispy and golden',
      fr: 'Tranches de plantain frites sucrées, croustillantes et dorées'
    },
    price: 500,
    category: 'FOODS',
    image: 'https://images.pexels.com/photos/5848912/pexels-photo-5848912.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 'ndole',
    name: {
      en: 'Ndolé',
      fr: 'Ndolé'
    },
    description: {
      en: 'Traditional Cameroonian stew with bitterleaf and peanuts',
      fr: 'Ragoût traditionnel camerounais aux feuilles amères et arachides'
    },
    price: 2000,
    category: 'FOODS',
    image: 'https://www.chefspencil.com/wp-content/uploads/Ndole-1.jpg.webp'
  },
  {
    id: 'meat-skewers',
    name: {
      en: 'Meat Skewers',
      fr: 'Brochettes de Viande'
    },
    description: {
      en: 'Juicy beef skewers marinated in spicy sauce',
      fr: 'Brochettes de bœuf juteuses marinées dans une sauce épicée'
    },
    price: 1800,
    category: 'FOODS',
    image: 'https://images.pexels.com/photos/5474640/pexels-photo-5474640.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  // DRINKS
  {
    id: 'palm-wine',
    name: {
      en: 'Palm Wine',
      fr: 'Vin de Palme'
    },
    description: {
      en: 'Fresh traditional palm wine, naturally fermented',
      fr: 'Vin de palme traditionnel frais, fermenté naturellement'
    },
    price: 800,
    category: 'DRINKS',
    image: 'https://images.pexels.com/photos/338713/pexels-photo-338713.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 'ginger-beer',
    name: {
      en: 'Ginger Beer',
      fr: 'Bière de Gingembre'
    },
    description: {
      en: 'Spicy homemade ginger beer, refreshing and natural',
      fr: 'Bière de gingembre maison épicée, rafraîchissante et naturelle'
    },
    price: 600,
    category: 'DRINKS',
    image: 'https://images.pexels.com/photos/1283219/pexels-photo-1283219.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 'bissap',
    name: {
      en: 'Bissap Juice',
      fr: 'Jus de Bissap'
    },
    description: {
      en: 'Refreshing hibiscus flower drink with natural sweeteners',
      fr: 'Boisson rafraîchissante à la fleur d\'hibiscus avec édulcorants naturels'
    },
    price: 500,
    category: 'DRINKS',
    image: 'https://images.pexels.com/photos/1283219/pexels-photo-1283219.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 'coconut-water',
    name: {
      en: 'Fresh Coconut Water',
      fr: 'Eau de Coco Fraîche'
    },
    description: {
      en: 'Pure coconut water straight from fresh coconuts',
      fr: 'Eau de coco pure directement des noix de coco fraîches'
    },
    price: 700,
    category: 'DRINKS',
    image: 'https://images.pexels.com/photos/1274568/pexels-photo-1274568.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 'fruit-cocktail',
    name: {
      en: 'Tropical Fruit Cocktail',
      fr: 'Cocktail de Fruits Tropicaux'
    },
    description: {
      en: 'Mixed tropical fruits blended into a refreshing drink',
      fr: 'Fruits tropicaux mélangés en boisson rafraîchissante'
    },
    price: 900,
    category: 'DRINKS',
    image: 'https://images.pexels.com/photos/1843297/pexels-photo-1843297.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: 'mineral-water',
    name: {
      en: 'Mineral Water',
      fr: 'Eau Minérale'
    },
    description: {
      en: 'Cold bottled mineral water',
      fr: 'Eau minérale en bouteille froide'
    },
    price: 300,
    category: 'DRINKS',
    image: 'https://images.pexels.com/photos/1000084/pexels-photo-1000084.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];