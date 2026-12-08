/* Hämtar elementet från leo.html */
const skills = document.getElementById('skills');

/* Lägger till klassen 'loaded' när sidan har laddat klart */
window.addEventListener('load', () => {
    skills.classList.add('loaded');
});