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
    id: 'burger-simple',
    name: {
      en: 'Burger',
      fr: 'Burger'
    },
    description: {
      en: 'A simple burger',
      fr: ' Un burger simple'
    },
    price: 1500,
    category: 'FOODS',
    image: 'https://cmx.weightwatchers.com/assets-proxy/weight-watchers/image/upload/v1594406683/visitor-site/prod/ca/burgers_masthead_xtkxft'
  },
  {
    id: 'burger-fries',
    name: {
      en: 'Burger with Fries',
      fr: 'Burger avec Frites'
    },
    description: {
      en: ' A burger with fries',
      fr: ' Un burger avec frites'
    },
    price: 2000,
    category: 'FOODS',
    image: 'https://connect.regencycenters.com/hubfs/blog-files/burger-fries_shutterstock_169468583.jpg'
  },
  {
    id: 'fries',
    name: {
      en: ' Portion of Potato Fries',
      fr: 'Portion de Frites de Pommes de Terre'
    },
    description: {
      en: ' A portion of potato fries ',
      fr: ' Une portion de frites de pommes de terre'
    },
    price: 500,
    category: 'FOODS',
    image: 'https://moogys.fr/wp-content/uploads/2021/04/frites.png'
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
    image: 'https://www.simplyrecipes.com/thmb/EOMPaYatIY67uFqUXTedXJoCFic=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Simply-Recipes-Maduros-Serp-LEAD-Overhead-Vertical-61b72217c65b46108a09b649b7c28ae0.jpg'
  },
  {
    id: 'chicken',
    name: {
      en: 'Chicken',
      fr: 'Poulet'
    },
    description: {
      en: ' Grilled chicken',
      fr: ' Poulet grille'
    },
    price: 2000,
    category: 'FOODS',
    image: 'https://i.ytimg.com/vi/pE0X7iRJR8Q/maxresdefault.jpg'
  },
  {
    id: 'pork-skewers',
    name: {
      en: 'Pork Skewers',
      fr: 'Brochettes de Porcs'
    },
    description: {
      en: 'Grilled pork skewers',
      fr: ' Brochettes de porcs grille'
    },
    price: 300,
    category: 'FOODS',
    image: 'https://www.toques2cuisine.com/wp-content/uploads/2016/05/BROCHETTES-DE-PORC-AU-CHORIZO-656.jpg'
  },
  {
    id: 'meat-skewers',
    name: {
      en: 'Meat Skewers',
      fr: 'Brochettes de Viande de Bœuf'
    },
    description: {
      en: ' Grilled meat stewers',
      fr: ' Brochettes de viande de bœuf grille'
    },
    price: 200,
    category: 'FOODS',
    image: 'https://www.platetrecette.fr/wp-content/uploads/2022/05/Brochettes-de-viande-et-legumes-au-four.jpg'
  },
    
  // DRINKS
  {
    id: 'manyan',
    name: {
      en: 'Manyan',
      fr: 'Manyan'
    },
    description: {
      en: '',
      fr: ''
    },
    price: 1000,
    category: 'DRINKS',
    image: 'https://tse4.mm.bing.net/th/id/OIP.Y-C0PVKAGtGmhRKlBMpj9wHaFj?pid=Api&P=0&h=180'
  },
  {
    id: 'booster',
    name: {
      en: 'Booster',
      fr: 'Booster '
    },
    description: {
      en: '',
      fr: ''
    },
    price: 1000,
    category: 'DRINKS',
    image: 'https://tse4.mm.bing.net/th/id/OIP.gMomCkZjgDQ6LZPNdr2u_gHaHa?pid=Api&P=0&h=180'
  },
  {
    id: 'vody',
    name: {
      en: 'Vody',
      fr: 'Vody'
    },
    description: {
      en: '',
      fr: ''
    },
    price: 1000,
    category: 'DRINKS',
    image: 'https://tse2.mm.bing.net/th/id/OIP.jizaktx44iLBDc46fRRBegHaHa?pid=Api&P=0&h=180'
  },
  {
    id: 'sprite',
    name: {
      en: 'Sprite',
      fr: 'Sprite'
    },
    description: {
      en: '',
      fr: ''
    },
    price: 600,
    category: 'DRINKS',
    image: 'https://tse4.mm.bing.net/th/id/OIP.PzaLSI3tImpoZ7pNm4gZFQHaHa?pid=Api&P=0&h=180'
  },
  {
    id: 'mineral-water',
    name: {
      en: 'Mineral Water',
      fr: 'Eau Minérale'
    },
    description: {
      en: '',
      fr: ''
    },
    price: 500,
    category: 'DRINKS',
    image: 'https://tse2.mm.bing.net/th/id/OIP.R_ZidzAjfajfmQWBw0ubyQHaHa?pid=Api&P=0&h=180'
  }
];