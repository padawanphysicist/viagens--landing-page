// Função para mudar o tamanho da fonte
let currentFontSize = 16;
const htmlElement = document.documentElement;

function changeFontSize(delta) {
    currentFontSize += delta;
    if (currentFontSize < 12) currentFontSize = 12;
    if (currentFontSize > 24) currentFontSize = 24;
    htmlElement.style.setProperty('--base-font-size', currentFontSize + 'px');
}

// Função para alternar o modo de alto contraste
function toggleContrast() {
    document.body.classList.toggle('high-contrast');
    
    // Salvar preferência no localStorage
    const isHighContrast = document.body.classList.contains('high-contrast');
    localStorage.setItem('highContrast', isHighContrast);
}

// Carregar preferências ao iniciar
window.onload = () => {
    if (localStorage.getItem('highContrast') === 'true') {
        document.body.classList.add('high-contrast');
    }
};
