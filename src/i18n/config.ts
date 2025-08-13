import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Header
      "summer_vibe": "Summer Vibes: Maé's Stand",
      "menu": "Menu",
      "yaoundé_cameroon": "The National Museum, Yaoundé, Cameroon",
      
      // Categories
      "all": "ALL",
      "foods": "FOODS", 
      "drinks": "DRINKS",
      
      // Cart/Total
      "total": "Total",
      "items_selected": "items selected",
      "no_items": "No items selected",
      "add_items": "Add items to see your total",
      
      // Currency
      "xaf": "XAF",
      
      // Actions
      "quantity": "Quantity",
      "add": "Add",
      "remove": "Remove",
      
      // Footer
      "scan_qr": "Scan QR code to access this menu",
      "event_info": "Summer Vibe Event - Yaoundé"
    }
  },
  fr: {
    translation: {
      // Header
      "summer_vibe": "Summer Vibes : Stand de Maé",
      "menu": "Menu",
      "yaoundé_cameroon": "Musée Nationale, Yaoundé, Cameroun",
      
      // Categories
      "all": "TOUT",
      "foods": "PLATS",
      "drinks": "BOISSONS",
      
      // Cart/Total
      "total": "Total",
      "items_selected": "articles sélectionnés",
      "no_items": "Aucun article sélectionné",
      "add_items": "Ajoutez des articles pour voir votre total",
      
      // Currency
      "xaf": "FCFA",
      
      // Actions
      "quantity": "Quantité",
      "add": "Ajouter",
      "remove": "Retirer",
      
      // Footer
      "scan_qr": "Scannez le code QR pour accéder à ce menu",
      "event_info": "Événement Summer Vibe - Yaoundé"
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'fr', // Default to French as specified
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;