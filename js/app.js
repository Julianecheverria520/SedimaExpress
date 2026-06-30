// 1. Menú móvil (con validación para evitar errores nulos)
const mobileMenuBtn = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if(navMenu.classList.contains('active')){
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// 2. Lógica para enviar el formulario de cotización a WhatsApp
const numeroWhatsApp = "34637472360"; // Número actualizado

const heroForm = document.getElementById('quote-form-hero');

if (heroForm) {
    heroForm.addEventListener('submit', function(e) {
        e.preventDefault(); 

        // Recoger los valores del nuevo formulario
        const selects = heroForm.querySelectorAll('select');
        const inputs = heroForm.querySelectorAll('input');

        const origen = selects[0].value;
        const destino = selects[1].value;
        const peso = inputs[0].value;
        const unidad = selects[2].value;
        const tipoEnvio = selects[3].value;

        // Crear el mensaje formateado
        const mensaje = `Hola Sedima Express,%0A%0A` +
                        `Quiero cotizar un envío rápido desde su web:%0A` +
                        `📍 *Origen:* ${origen}%0A` +
                        `🇨🇴 *Destino:* ${destino}%0A` +
                        `⚖️ *Peso:* ${peso} ${unidad}%0A` +
                        `📦 *Tipo:* ${tipoEnvio}%0A%0A` +
                        `¿Me podrían dar información sobre el costo y el proceso?`;

        const whatsappURL = `https://wa.me/${numeroWhatsApp}?text=${mensaje}`;
        window.open(whatsappURL, '_blank');
    });
}

// 3. Pequeña animación para las FAQs (Preguntas frecuentes)
const faqItems = document.querySelectorAll('.faq-item');

if (faqItems.length > 0) {
    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            const icon = item.querySelector('i');
            if(icon.classList.contains('fa-plus')) {
                icon.classList.replace('fa-plus', 'fa-minus');
                item.style.border = "2px solid var(--primary-yellow)";
            } else {
                icon.classList.replace('fa-minus', 'fa-plus');
                item.style.border = "1px solid var(--border-color)";
            }
        });
    });
}