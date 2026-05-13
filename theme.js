
const toggle = document.getElementById('theme-toggle');

function applyTheme(theme){
    document.body.classList.remove('light-mode','dark-mode');
    document.body.classList.add(theme);
    localStorage.setItem('theme', theme);
}

const saved = localStorage.getItem('theme') || 'light-mode';
window.onload = () => {
    applyTheme(saved);
}

if(toggle){
    toggle.addEventListener('click', () => {
        const current = document.body.classList.contains('dark-mode')
            ? 'dark-mode'
            : 'light-mode';
        applyTheme(current === 'dark-mode' ? 'light-mode' : 'dark-mode');
    });
}
