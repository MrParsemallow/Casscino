document.addEventListener('DOMContentLoaded', () => {
    const SUITS = ['♠', '♥', '♦', '♣'];
    const RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
    const VALUES = {
        '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10,
        'J': 10, 'Q': 10, 'K': 10, 'A': 11
    };

    // --- State Variables ---
    let deck = [];
    let playerHand = [];
    let dealerHand = [];
    let balance = 0;
    let currentBet = 0;
    let gameInProgress = false;
    let playerId = null;

    // --- DOM Elements ---
    const balanceSpan = document.getElementById('balance');
    const betInput = document.getElementById('bet-amount');
    const placeBetBtn = document.getElementById('place-bet-btn');
    const playerHandDiv = document.getElementById('player-hand');
    const dealerHandDiv = document.getElementById('dealer-hand');
    const playerScoreSpan = document.getElementById('player-score');
    const dealerScoreSpan = document.getElementById('dealer-score');
    const statusDiv = document.getElementById('status');
    const hitBtn = document.getElementById('hit-btn');
    const standBtn = document.getElementById('stand-btn');
    const doubleBtn = document.getElementById('double-btn');
    const restartBtn = document.getElementById('restart-btn');

    // --- Fetch balance from backend ---
    async function fetchBalanceFromServer() {
        try {
            const res = await fetch(`/user/balance/${playerId}`);
            const data = await res.json();
            balance = data.balance;
            updateBalanceDisplay();
        } catch (err) {
            console.error("❌ Failed to fetch balance:", err);
            setStatus("Error loading balance.");
        }
    }

    // --- Update balance to backend ---
    async function updateBalanceToServer() {
        try {
            await fetch(`/user/balance/${playerId}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ newBalance: balance })
            });
        } catch (err) {
            console.error("❌ Failed to update balance:", err);
        }
    }

    function createDeck() {
        deck = [];
        for (const suit of SUITS) {
            for (const rank of RANKS) {
                deck.push({ rank, suit, value: VALUES[rank] });
            }
        }
        for (let i = deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [deck[i], deck[j]] = [deck[j], deck[i]];
        }
    }

    function calculateHandValue(hand) {
        let value = 0, aceCount = 0;
        for (const card of hand) {
            value += card.value;
            if (card.rank === 'A') aceCount++;
        }
        while (value > 21 && aceCount > 0) {
            value -= 10;
            aceCount--;
        }
        return value;
    }

    function renderCard(card, isHidden = false) {
        const cardDiv = document.createElement('div');
        cardDiv.classList.add('card');
        if (isHidden) {
            cardDiv.classList.add('hidden');
        } else {
            const rankDiv = document.createElement('div');
            rankDiv.classList.add('rank');
            rankDiv.textContent = card.rank;

            const suitDiv = document.createElement('div');
            suitDiv.classList.add('suit');
            suitDiv.textContent = card.suit;

            if (['♥', '♦'].includes(card.suit)) cardDiv.classList.add('red');
            cardDiv.appendChild(rankDiv);
            cardDiv.appendChild(suitDiv);
        }
        return cardDiv;
    }

    function renderHands(revealDealer = false) {
        playerHandDiv.innerHTML = '';
        playerHand.forEach(card => playerHandDiv.appendChild(renderCard(card)));
        playerScoreSpan.textContent = calculateHandValue(playerHand);

        dealerHandDiv.innerHTML = '';
        dealerHand.forEach((card, index) => {
            dealerHandDiv.appendChild(renderCard(card, index === 0 && !revealDealer));
        });

        dealerScoreSpan.textContent = revealDealer
            ? calculateHandValue(dealerHand)
            : dealerHand.length > 1 ? VALUES[dealerHand[1].rank] : 0;
    }

    function updateBalanceDisplay() {
        balanceSpan.textContent = balance;
        betInput.max = balance;
    }

    function setStatus(message) {
        statusDiv.textContent = message;
    }

    function updateButtonStates(canBet, canPlay) {
        placeBetBtn.disabled = !canBet || gameInProgress;
        betInput.disabled = !canBet || gameInProgress;
        restartBtn.disabled = !canBet || gameInProgress;

        hitBtn.disabled = !canPlay;
        standBtn.disabled = !canPlay;
        doubleBtn.disabled = !(canPlay && playerHand.length === 2 && balance >= currentBet);
    }

    function endRound(message, payoutMultiplier) {
        gameInProgress = false;
        renderHands(true);
        setStatus(message);

        let outcome;
        if (payoutMultiplier > 0) {
            balance += currentBet + (currentBet * payoutMultiplier);
            outcome = 'win';
        } else if (payoutMultiplier === 0) {
            balance += currentBet;
            outcome = 'push';
        } else {
            outcome = 'loss';
        }

        currentBet = 0;
        updateBalanceDisplay();
        updateButtonStates(true, false);

        if (balance < 10) {
            setStatus(message + " You're low on funds!");
            if (balance <= 0) {
                setStatus(message + " Game Over! You're out of money.");
                updateButtonStates(false, false);
            }
        }

        const gameResult = {
            roomId: 1,
            playerId,
            playerCards: playerHand,
            dealerCards: dealerHand,
            result: outcome
        };

        fetch('/games/save-result', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(gameResult)
        })
            .then(res => res.json())
            .then(data => console.log("✅ Game result saved:", data))
            .catch(err => console.error("❌ Failed to save result:", err));

        updateBalanceToServer();
    }

    function placeBet() {
        if (gameInProgress) return;
        const betAmount = parseInt(betInput.value);
        if (isNaN(betAmount) || betAmount < 10 || betAmount > balance) {
            setStatus("Invalid bet amount. Min: 10, Max: " + balance);
            return;
        }
        if (balance < 10) {
            setStatus("Not enough balance to play!");
            return;
        }
        balance -= betAmount;
        currentBet = betAmount;
        updateBalanceDisplay();
        setStatus(`Bet ${currentBet} placed. Good luck!`);
        startGame();
    }

    function startGame() {
        gameInProgress = true;
        createDeck();
        playerHand = [deck.pop(), deck.pop()];
        dealerHand = [deck.pop(), deck.pop()];
        renderHands(false);
        updateButtonStates(false, true);
        if (!checkForBlackjack()) {
            setStatus("Your turn. Hit, Stand, or Double?");
        }
    }

    function hit() {
        if (!gameInProgress) return;
        playerHand.push(deck.pop());
        renderHands(false);

        const playerValue = calculateHandValue(playerHand);
        if (playerValue > 21) {
            endRound("Bust! You lose.", -1);
        } else {
            doubleBtn.disabled = true;
            setStatus("Hit or Stand?");
        }
    }

    function stand() {
        if (!gameInProgress) return;
        updateButtonStates(false, false);
        setStatus("Dealer's turn...");
        dealerPlay();
    }

    function doubleDown() {
        if (!gameInProgress || playerHand.length !== 2 || balance < currentBet) return;
        balance -= currentBet;
        currentBet *= 2;
        updateBalanceDisplay();
        setStatus(`Doubled down for ${currentBet}! Dealing one card...`);
        playerHand.push(deck.pop());
        renderHands(false);

        const playerValue = calculateHandValue(playerHand);
        if (playerValue > 21) {
            endRound(`Bust on double down! You lose ${currentBet}.`, -1);
        } else {
            updateButtonStates(false, false);
            setStatus(`You have ${playerValue}. Dealer's turn...`);
            dealerPlay();
        }
    }

    async function dealerPlay() {
        renderHands(true);
        let dealerValue = calculateHandValue(dealerHand);
        setStatus(`Dealer has ${dealerValue}.`);

        while (dealerValue < 17) {
            setStatus(`Dealer hits...`);
            await new Promise(resolve => setTimeout(resolve, 800));
            dealerHand.push(deck.pop());
            renderHands(true);
            dealerValue = calculateHandValue(dealerHand);
            setStatus(`Dealer has ${dealerValue}.`);

            if (dealerValue > 21) {
                endRound("Dealer busts! You win!", 1);
                return;
            }
        }

        const playerValue = calculateHandValue(playerHand);
        if (playerValue > dealerValue) {
            endRound("You win!", 1);
        } else if (playerValue < dealerValue) {
            endRound("Dealer wins.", -1);
        } else {
            endRound("Push!", 0);
        }
    }

    // --- Fetch Player ID from JWT session ---
    async function fetchPlayerIdFromSession() {
        try {
            const res = await fetch('/api/data', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}` // adjust if using cookies
                }
            });
            const data = await res.json();
            if (!data.user || !data.user.id) throw new Error("Invalid user session");
            playerId = data.user.id;
            await fetchBalanceFromServer();
            setStatus("Place your bet to start the game!");
            updateButtonStates(true, false);
        } catch (err) {
            console.error("❌ Failed to get user session:", err);
            setStatus("You must be logged in to play.");
            updateButtonStates(false, false);
        }
    }

    // --- Event Listeners ---
    placeBetBtn.addEventListener('click', placeBet);
    restartBtn.addEventListener('click', () => {
        if (!gameInProgress) {
            playerHandDiv.innerHTML = '';
            dealerHandDiv.innerHTML = '';
            playerScoreSpan.textContent = '0';
            dealerScoreSpan.textContent = '0';
            setStatus('Place your bet for the next round!');
            updateButtonStates(true, false);
        }
    });
    hitBtn.addEventListener('click', hit);
    standBtn.addEventListener('click', stand);
    doubleBtn.addEventListener('click', doubleDown);

    // --- Initial Setup ---
    fetchPlayerIdFromSession();
});
