
function setLanguage(lang){
    localStorage.setItem('language', lang);
    updateLanguage(lang);
}

function updateLanguage(lang){
    document.querySelectorAll('[data-de]').forEach(el=>{
        el.innerHTML = lang === 'de'
            ? el.getAttribute('data-de')
            : el.getAttribute('data-en');
    });
}

window.onload = () => {
    const lang = localStorage.getItem('language') || 'de';
    updateLanguage(lang);
}
