// 1. Menú móvil
const mobileMenuBtn = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

mobileMenuBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    // Cambiar el icono de hamburguesa a X
    const icon = mobileMenuBtn.querySelector('i');
    if(navMenu.classList.contains('active')){
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Cerrar el menú al hacer clic en un enlace (en móvil)
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileMenuBtn.querySelector('i').classList.remove('fa-times');
        mobileMenuBtn.querySelector('i').classList.add('fa-bars');
    });
});

// 2. Lógica del Formulario a WhatsApp
// ATENCIÓN: Cambia este número por el WhatsApp real de tu empresa (con código de país, sin el +, ej: 34600000000)
const numeroWhatsApp = "34600000000"; 

const quoteForm = document.getElementById('quote-form');

quoteForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que la página se recargue

    // Recoger los valores
    const nombre = document.getElementById('nombre').value;
    const telefono = document.getElementById('telefono').value;
    const origen = document.getElementById('origen').value;
    const destino = document.getElementById('destino').value;
    const peso = document.getElementById('peso').value;
    const descripcion = document.getElementById('descripcion').value;

    // Crear el mensaje
    const mensaje = `Hola Sedima Express, mi nombre es *${nombre}*.%0A%0A` +
                    `Me gustaría solicitar una cotización con los siguientes datos:%0A` +
                    `📍 *Origen:* ${origen} (España)%0A` +
                    `🇨🇴 *Destino:* ${destino} (Colombia)%0A` +
                    `⚖️ *Peso aprox:* ${peso} kg%0A` +
                    `📦 *Descripción:* ${descripcion}%0A%0A` +
                    `Mi teléfono de contacto es: ${telefono}. Quedo atento/a.`;

    // Crear URL de la API de WhatsApp
    const whatsappURL = `https://wa.me/${numeroWhatsApp}?text=${mensaje}`;

    // Abrir WhatsApp en una pestaña nueva
    window.open(whatsappURL, '_blank');
});

// 3. Lógica del Banner de Cookies
const cookieBanner = document.getElementById('cookie-banner');
const acceptCookiesBtn = document.getElementById('accept-cookies');
const rejectCookiesBtn = document.getElementById('reject-cookies');

// Comprobar si ya hay una preferencia guardada
if (!localStorage.getItem('cookiesAceptadas')) {
    setTimeout(() => {
        cookieBanner.classList.add('show');
    }, 1000);
}

acceptCookiesBtn.addEventListener('click', () => {
    localStorage.setItem('cookiesAceptadas', 'true');
    cookieBanner.classList.remove('show');
    // Aquí podrías cargar scripts de Google Analytics, Facebook Pixel, etc.
});

rejectCookiesBtn.addEventListener('click', () => {
    localStorage.setItem('cookiesAceptadas', 'false');
    cookieBanner.classList.remove('show');
});