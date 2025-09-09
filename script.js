document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.portfolio-section');
    const contactToggle = document.querySelector('.contact-toggle');
    const contactContent = document.querySelector('.contact-content-box');
    const toggleIcon = document.querySelector('.toggle-icon');

    // Animação de fade-in ao rolar a página
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Funcionalidade de "abrir" o bloco de contato
    contactToggle.addEventListener('click', () => {
        contactContent.classList.toggle('is-open');
        toggleIcon.classList.toggle('rotated');
    });
});