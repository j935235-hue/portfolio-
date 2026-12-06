AOS.init();

const hamburger = document.querySelector('.hamburger');
const gnb = document.querySelector('.gnb');

if (hamburger && gnb) {
  hamburger.addEventListener('click', () => {
    gnb.classList.toggle('open');

    if (gnb.classList.contains('open')) {
      hamburger.textContent = '✕';
    } else {
      hamburger.textContent = '☰';
    }
  });
}

const tabBtns = document.querySelectorAll('.tab-btn');
const projectCards = document.querySelectorAll('#projects .card');

projectCards.forEach((card) => {
  card.classList.add('show');
});

tabBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    tabBtns.forEach((item) => {
      item.classList.remove('active');
    });
    btn.classList.add('active');

    projectCards.forEach((card) => {
      card.classList.remove('show');
    });

    projectCards.forEach((card) => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.add('show');
      }
    });
  });
});