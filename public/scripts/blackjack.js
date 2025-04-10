// script.js

const suits = ['♠', '♥', '♦', '♣'];
const ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

let deck, playerHand, dealerHand, gameOver, doubled, balance = 1000, currentBet = 0;

const dealerDiv = document.getElementById('dealer-hand');
const playerDiv = document.getElementById('player-hand');
const statusDiv = document.getElementById('status');
const balanceSpan = document.getElementById('balance');
const betInput = document.getElementById('bet-amount');

function createDeck() {
    let d = [];
    for (let suit of suits) {
        for (let rank of ranks) {
            d.push({ rank, suit });
        }
    }
    return d.sort(() => Math.random() - 0.5);
}

function getValue(card) {
    if (['J', 'Q', 'K'].includes(card.rank)) return 10;
    if (card.rank === 'A') return 11;
    return parseInt(card.rank);
}

function handValue(hand) {
    let value = 0, aces = 0;
    for (let card of hand) {
        value += getValue(card);
        if (card.rank === 'A') aces++;
    }
    while (value > 21 && aces > 0) {
        value -= 10;
        aces--;
    }
    return value;
}

function renderHand(hand, element, hideFirst = false) {
    element.innerHTML = '';
    hand.forEach((card, i) => {
        const div = document.createElement('div');
        div.className = 'card';
        if (['♥', '♦'].includes(card.suit)) div.classList.add('red');
        div.innerHTML = hideFirst && i === 0 && !gameOver ? '🂠' : `<div>${card.rank}</div><div>${card.suit}</div>`;
        element.appendChild(div);
    });
}

function hit() {
    if (gameOver) return;
    playerHand.push(deck.pop());
    renderHands();
    if (handValue(playerHand) > 21) {
        gameOver = true;
        statusDiv.textContent = "You bust! Dealer wins.";
        updateBalance(false);
        renderHands(true);
    }
}

function stand() {
    if (gameOver) return;
    gameOver = true;
    dealerPlay();
}

function double() {
    if (gameOver || playerHand.length !== 2 || balance < currentBet) return;
    doubled = true;
    balance -= currentBet;
    currentBet *= 2;
    updateBalanceDisplay();
    playerHand.push(deck.pop());
    renderHands();
    if (handValue(playerHand) > 21) {
        gameOver = true;
        statusDiv.textContent = "You bust on double!";
        updateBalance(false);
        renderHands(true);
    } else {
        stand();
    }
}

function dealerPlay() {
    renderHands(true);
    while (handValue(dealerHand) < 17) {
        dealerHand.push(deck.pop());
        renderHands(true);
    }

    const playerTotal = handValue(playerHand);
    const dealerTotal = handValue(dealerHand);

    let outcome;
    if (dealerTotal > 21 || playerTotal > dealerTotal) {
        outcome = doubled ? "You win double!" : "You win!";
        updateBalance(true);
    } else if (dealerTotal === playerTotal) {
        outcome = "Push!";
        balance += currentBet;
        updateBalanceDisplay();
    } else {
        outcome = "Dealer wins.";
        updateBalance(false);
    }

    statusDiv.textContent = outcome;
}

function startGame() {
    if (balance < 10) {
        alert("You are out of money!");
        return;
    }
    deck = createDeck();
    playerHand = [deck.pop(), deck.pop()];
    dealerHand = [deck.pop(), deck.pop()];
    gameOver = false;
    doubled = false;
    statusDiv.textContent = '';
    renderHands();
}

function renderHands(showDealer = false) {
    renderHand(playerHand, playerDiv);
    renderHand(dealerHand, dealerDiv, !showDealer);
}

function updateBalanceDisplay() {
    balanceSpan.textContent = balance;
}

function updateBalance(win) {
    if (win) balance += currentBet * 2;
    updateBalanceDisplay();
}

function placeBet() {
    let bet = parseInt(betInput.value);
    if (isNaN(bet) || bet < 10 || bet > balance) {
        alert("Invalid bet.");
        return;
    }
    balance -= bet;
    currentBet = bet;
    updateBalanceDisplay();
    startGame();
}

// Auto-init
updateBalanceDisplay();
