// language.js

// Language data
const translations = {
  english: {
    search: "Search",
    home: "Home",
    cart: "Cart",
    all: "All",
    veg: "Veg",
    nonveg: "Non-Veg",
    drink: "Drink",
    popular: "Popular"
  },
  nepali: {
    search: "खोज्नुहोस्",
    home: "गृहपृष्ठ",
    cart: "कार्ट",
    all: "सबै",
    veg: "शाकाहारी",
    nonveg: "मासाहारी",
    drink: "पेय",
    popular: "लोकप्रिय"
  },
  hindi: {
    search: "खोजें",
    home: "होम",
    cart: "कार्ट",
    all: "सभी",
    veg: "शाकाहारी",
    nonveg: "मांसाहारी",
    drink: "पेय",
    popular: "लोकप्रिय"
  },
  chinese: {
    search: "搜索",
    home: "主页",
    cart: "购物车",
    all: "所有",
    veg: "素食",
    nonveg: "荤菜",
    drink: "饮料",
    popular: "热门"
  },
  japanese: {
    search: "検索",
    home: "ホーム",
    cart: "カート",
    all: "すべて",
    veg: "ベジタリアン",
    nonveg: "ノンベジ",
    drink: "飲み物",
    popular: "人気"
  }
};

// Set and store selected language
function setLanguage(lang) {
  localStorage.setItem("language", lang);
  updateTextContent();
}

// Update text based on selected language
function updateTextContent() {
  const lang = localStorage.getItem("language") || "english";
  const textData = translations[lang];

  if (!textData) return; // Exit if language not supported

  for (const id in textData) {
    const element = document.getElementById(id);
    if (element) {
      element.textContent = textData[id];
    }
  }
}

// Update on page load
document.addEventListener("DOMContentLoaded", updateTextContent);
