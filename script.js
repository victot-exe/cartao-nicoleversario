const display = document.getElementById('photoDisplay');
const btn = document.getElementById('celebrateBtn');

// 1. Números válidos (01 a 40, exceto 13)
const validNumbers = [];
for (let i = 1; i <= 40; i++) {
    if (i !== 13) {
        validNumbers.push(i.toString().padStart(2, '0'));
    }
}

let photosInUse = [];

function getRandomPhotoPath() {
    const availableNumbers = validNumbers.filter(num => !photosInUse.includes(num));
    const randomIndex = Math.floor(Math.random() * availableNumbers.length);
    const chosenNum = availableNumbers[randomIndex];
    return chosenNum;
}

function initPhotos() {
    for (let i = 0; i < 5; i++) {
        const num = getRandomPhotoPath();
        photosInUse.push(num);
        const card = document.createElement('div');
        card.className = 'photo-card';
        card.id = `card-${i}`;
        card.style.transform = `rotate(${Math.random() * 10 - 5}deg)`;
        card.innerHTML = `<img src="assets/fotos/${num}.jpg" id="img-${i}">`;
        display.appendChild(card);
    }
}

setInterval(() => {
    const slotIndex = Math.floor(Math.random() * 5);
    const cardElement = document.getElementById(`card-${slotIndex}`);
    const imgElement = document.getElementById(`img-${slotIndex}`);

    cardElement.classList.add('flipping');

    setTimeout(() => {
        const newNum = getRandomPhotoPath();
        photosInUse[slotIndex] = newNum;
        imgElement.src = `assets/fotos/${newNum}.jpg`;
        cardElement.classList.remove('flipping');
    }, 400);
}, 3000);


btn.addEventListener('click', (e) => {
    const emojis = ['❤️', '✨', '🌸', '🎂', '💖'];
    
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-20px';
        confetti.style.fontSize = Math.random() * 20 + 20 + 'px';
        confetti.style.zIndex = '1000';
        confetti.style.pointerEvents = 'none';
        
        document.body.appendChild(confetti);

        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(100vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'linear'
        });

        animation.onfinish = () => confetti.remove();
    }
});

initPhotos();