const cards = document.querySelectorAll('.memory-card');
const restartBtn = document.getElementById('reiniciar-btn');

let hasFlippedCard = false;
let lockBoard = false;
let firstCard = null;
let secondCard = null;

function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;

  this.classList.add('flip');

  if (!hasFlippedCard) {
    hasFlippedCard = true;
    firstCard = this;
    return;
  }

  secondCard = this;
  checkForMatch();
}

function checkForMatch() {
  const isMatch = firstCard.dataset.modelo === secondCard.dataset.modelo;
  isMatch ? disableCards() : unflipCards();
}

function disableCards() {
  firstCard.removeEventListener('click', flipCard);
  secondCard.removeEventListener('click', flipCard);

  firstCard.classList.add('matched');
  secondCard.classList.add('matched');

  resetBoard();
}

function unflipCards() {
  lockBoard = true;

  setTimeout(() => {
    firstCard.classList.remove('flip');
    secondCard.classList.remove('flip');
    resetBoard();
  }, 1500);
}

function resetBoard() {
  [hasFlippedCard, lockBoard] = [false, false];
  [firstCard, secondCard] = [null, null];
}

function shuffleCards() {
  cards.forEach(card => {
    const randomPos = Math.floor(Math.random() * cards.length);
    card.style.order = randomPos;
  });
}

function restartGame() {
  lockBoard = true;
  cards.forEach(card => {
    card.classList.remove('flip', 'matched');
    card.removeEventListener('click', flipCard);
    card.addEventListener('click', flipCard);
  });

  resetBoard();

  setTimeout(() => {
    shuffleCards();
    lockBoard = false;
  }, 350);
}

restartBtn.addEventListener('click', restartGame);

(function init() {
  shuffleCards();
  cards.forEach(card => card.addEventListener('click', flipCard));
})();