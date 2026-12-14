const cardsContainer = document.querySelector('.price-cards');

let fav = JSON.parse(localStorage.getItem('fav')) || [];

function updateHearts() {
    const allHearts = document.querySelectorAll('.bi-heart');

    allHearts.forEach(heart => {
        const card = heart.closest('[data-id]');
        if (!card) return;
        const id = card.dataset.id;

        if (fav.includes(id)) {
            heart.classList.add('active');
        } else {
            heart.classList.remove('active');
        }
    })
}

cardsContainer.addEventListener('click', (event) => {
    const heart = event.target.closest('.bi-heart');
    if (!heart) return;

    const card = heart.closest('[data-id]');
    const id = card.dataset.id;

    if (fav.includes(id)) {
        fav = fav.filter(item => item !== id);
    } else {
        fav.push(id);
    }

    localStorage.setItem('fav', JSON.stringify(fav));
    updateHearts();
});
updateHearts();