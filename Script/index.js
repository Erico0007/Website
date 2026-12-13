// --- js/script.js ---

// Language Toggle Logic
function toggleLanguage() {
    const body = document.body;
    const btnText = document.getElementById('lang-btn-text');
    
    if (body.classList.contains('en')) {
        // Switch to French
        body.classList.remove('en');
        body.classList.add('fr');
        if (btnText) btnText.innerText = 'EN';
        
        // Save preference in the browser
        localStorage.setItem('language', 'fr');
    } else {
        // Switch to English
        body.classList.remove('fr');
        body.classList.add('en');
        if (btnText) btnText.innerText = 'FR';
        
        // Save preference in the browser
        localStorage.setItem('language', 'en');
    }
}

// Check for saved language preference when a page loads
document.addEventListener('DOMContentLoaded', () => {
    const savedLanguage = localStorage.getItem('language');
    const btnText = document.getElementById('lang-btn-text');
    
    if (savedLanguage === 'fr') {
        document.body.classList.remove('en');
        document.body.classList.add('fr');
        if (btnText) btnText.innerText = 'EN';
    }
});