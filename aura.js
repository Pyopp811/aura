const hearts = document.querySelectorAll('.bi-heart');
let cart = JSON.parse(localStorage.getItem('cart')) || [];
hearts.forEach(heart => {
    heart.addEventListener('click', () => {
        const card = heart.closest('[data-id');
        const id = card.dataset.id;
        if (cart.some(item => item.id === id)) {
            cart = cart.filter(item => item.id !== id);
        } else {
            const name = card.querySelector('.vase-tit, .sofa-tit, .lamp-tit, .pot-tit')?.textContent;
            const price = card.querySelector('.price')?.textContent;
            const img = card.querySelector('img')?.src;
            cart.push({ id, name, price, img });

            const message = document.querySelector('.alert');
            if (message) {
            message.classList.add('show');
            setTimeout(() => message.classList.remove('show'), 2000);
}
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        heart.classList.toggle('active');


    });
});

function updateHearts() {
    const allHearts = document.querySelectorAll('.bi-heart');
    allHearts.forEach(heart => {
        const card = heart.closest('[data-id]');
        if (!card) return;
        const id = card.dataset.id;

        if (cart.some(item => item.id === id)) {
            heart.classList.add('active');
        } else {
            heart.classList.remove('active');
        }
    });
}

updateHearts();


const container = document.getElementById('favContainer');
const emptyMessage = document.getElementById('emptyMessage');
const cartCount = document.getElementById('cartCount');
const delBtn = document.getElementById('clearCartBtn');

function renderCart() {
    if (!container) return;

    container.innerHTML = '';

    if(cart.length === 0) {
        if(emptyMessage) emptyMessage.style.display = 'block';
        if(cartCount) cartCount.textContent = '0';
        return;
    }

    if (emptyMessage) emptyMessage.style.display = 'none';
    if (cartCount) cartCount.textContent = cart.length;

    cart.forEach((item, index) => {
        const card = document.createElement('div');
        card.classList.add('cart-item');
        card.innerHTML = `
        <img src="${item.img}" alt="${item.name}" width="150px">
        <div class="card-info">
        <p>${item.name}</p>
        <p class="price">${item.price}</p>
        <div class="remove-btn" data-index="${index}">Удалить</div>
        </div>
`;
        container.append(card);
    });
}
renderCart();

function cardRemover() {
    if (container === null) return;

    container.addEventListener('click', (event) => {
        const btn = event.target.closest('.remove-btn');
        if (!btn) return;

        const index = btn.dataset.index;
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
    });
}

cardRemover();

const shareBtn = document.querySelectorAll('.bi-share');
shareBtn.forEach(share => {
    share.addEventListener('click', () => {
        if (navigator.share) {
            navigator.share({
                title: 'Aura',
                url: 'window.location.href'
            }) .catch((err) => {
                console.log('Перессылка отменена или не удалась');
            });
        }
    })
});