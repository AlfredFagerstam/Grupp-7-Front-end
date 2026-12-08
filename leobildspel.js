/* Hämtar elementen från leo.html */
const slideshowImage = document.getElementById('slideshowImage');
const slideshowCounter = document.getElementById('slideshowCounter');
const previousButton = document.getElementById('previousButton');
const nextButton = document.getElementById('nextButton');

/* Bilderna i bildspelet */
const slides = [
    { src: 'leo-slide1.png', alt: 'Projektmöte på Vektor Studio' },
    { src: 'leo-slide2.png', alt: 'Skiss på en ny webbplats' },
    { src: 'leo-slide3.png', alt: 'Workshop med kund' },
    { src: 'leo-slide4.png', alt: 'Planering på whiteboard' },
    { src: 'leo-slide5.png', alt: 'Lansering av en färdig sida' }
];

let currentIndex = 0;

/* Visar bilden på platsen currentIndex */
const showSlide = () => {
    slideshowImage.src = slides[currentIndex].src;
    slideshowImage.alt = slides[currentIndex].alt;
    slideshowCounter.textContent = 'Bild ' + (currentIndex + 1) + ' av ' + slides.length;
};

/* Stegar framåt eller bakåt */
const changeSlide = (step) => {
    currentIndex = currentIndex + step;

    if (currentIndex >= slides.length) {
        currentIndex = 0;
    }

    if (currentIndex < 0) {
        currentIndex = slides.length - 1;
    }

    showSlide();
};

nextButton.addEventListener('click', () => {
    changeSlide(1);
});

previousButton.addEventListener('click', () => {
    changeSlide(-1);
});

showSlide();