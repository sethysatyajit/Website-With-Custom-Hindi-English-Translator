// Translation data loaded from JSON files
let translations = {
    en: {},
    hi: {}
};

// Current language
let currentLang = 'en';

// Elements that need translation
const translatableElements = [
    { id: 'siteTitle', selector: '#siteTitle' },
    { id: 'heroTitle', selector: '#heroTitle' },
    { id: 'heroText', selector: '#heroText' },
    { id: 'translateTitle', selector: '#translateTitle' },
    { id: 'card1Title', selector: '#card1Title' },
    { id: 'card1Text', selector: '#card1Text' },
    { id: 'card2Title', selector: '#card2Title' },
    { id: 'card2Text', selector: '#card2Text' },
    { id: 'card3Title', selector: '#card3Title' },
    { id: 'card3Text', selector: '#card3Text' },
    { id: 'navHome', selector: '#navHome' },
    { id: 'navAbout', selector: '#navAbout' },
    { id: 'navContact', selector: '#navContact' }
];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Load translations from the server
    loadTranslations();
    
    // Set up event listeners
    document.getElementById('translateBtn').addEventListener('click', applyTranslation);
});

// Load translations from JSON files
async function loadTranslations() {
    try {
        const responseEn = await fetch('/translations/en.json');
        translations.en = await responseEn.json();
        
        const responseHi = await fetch('/translations/hi.json');
        translations.hi = await responseHi.json();
        
        console.log('Translations loaded successfully');
    } catch (error) {
        console.error('Error loading translations:', error);
        alert('Error loading translations. Please try refreshing the page.');
    }
}

// Apply translation based on selected language
function applyTranslation() {
    const languageSelector = document.getElementById('languageSelector');
    currentLang = languageSelector.value;
    
    // Update all translatable elements
    translatableElements.forEach(item => {
        const element = document.querySelector(item.selector);
        if (element && translations[currentLang][item.id]) {
            element.textContent = translations[currentLang][item.id];
        }
    });
    
    // Update language display
    const languageDisplay = document.getElementById('current_language');
    if (currentLang === 'en') {
        languageDisplay.textContent = 'Current language: English';
    } else {
        languageDisplay.textContent = 'वर्तमान भाषा: हिंदी';
    }
    
    // Add animation effect
    languageDisplay.style.transition = 'all 0.3s ease';
    languageDisplay.style.color = '#4285f4';
    setTimeout(() => {
        languageDisplay.style.color = '#4a5568';
    }, 1000);
    
    // Update button text
    const translateBtn = document.getElementById('translateBtn');
    if (currentLang === 'hi') {
        translateBtn.textContent = 'अनुवाद लागू करें';
    } else {
        translateBtn.textContent = 'Apply Translation';
    }
}