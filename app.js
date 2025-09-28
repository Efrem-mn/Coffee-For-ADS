const next = document.getElementById('next');
const prev = document.getElementById('prev');
const carousel = document.querySelector('.carousel');
const items = document.querySelectorAll('.carousel .item');
const countItems = items.length;
let active = 0;

function changeSlider() {
    
    items.forEach(el => el.classList.remove('active', 'other_1', 'other_2'));

    const other1 = (active - 1 + countItems) % countItems;
    const other2 = (active + 1) % countItems;

    items[active].classList.add('active');
    items[other1].classList.add('other_1');
    items[other2].classList.add('other_2');
}

next.onclick = () => {
    carousel.classList.remove('prev');
    carousel.classList.add('next');
    active = (active + 1) % countItems;
    changeSlider();
};

prev.onclick = () => {
    carousel.classList.remove('next');
    carousel.classList.add('prev');
    active = (active - 1 + countItems) % countItems;
    changeSlider();
};
changeSlider();
