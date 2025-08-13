document.addEventListener('DOMContentLoaded', () => {
    const frameworkCards = document.querySelectorAll('.framework-card');

    frameworkCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('active');
        });
    });
});