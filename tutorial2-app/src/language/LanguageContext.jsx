
import { createContext, useContext, useState } from "react";


const translations = {
  en: {
    welcome: "Welcome to Toy Store",
    products: "Products",
    addToCart: "Add to Cart",
    price: "Price",
    language: "Language",
  },
  ta: {
    welcome: "பொம்மை கடைக்கு வரவேற்கிறோம்",
    products: "பொருட்கள்",
    addToCart: "கூடையில் சேர்",
    price: "விலை",
    language: "மொழி",
  },
  hi: {
    welcome: "खिलौना दुकान में स्वागत है",
    products: "उत्पाद",
    addToCart: "कार्ट में डालें",
    price: "कीमत",
    language: "भाषा",
  },
};


const LanguageContext = createContext({
  lang: "en",
  t: translations.en,
  setLang: () => console.warn("No LanguageProvider found!"),
});

// 2. The Provider holds the state
export function LanguageProvider({ children, initialLang = "en" }) {
  const [lang, setLang] = useState(initialLang);

  const value = {
    lang,
    setLang, 
    t: translations[lang], 
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

// 3. A custom hook
export function useLanguage() {
  return useContext(LanguageContext);
}
