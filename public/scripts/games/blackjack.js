// public/scripts/blackjack.js

document.addEventListener('DOMContentLoaded', () => {
    // --- Constants ---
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
    let balance = 1000;
    let currentBet = 0;
    let gameInProgress = false; // Tracks if a hand is being played
    let playerCanDouble = false;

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

    // --- Sounds ---
    const sounds = {
        deal: new Audio('./assets/audio/deal.mp3'),
        card: new Audio('./assets/audio/card_flip.mp3'),
        win: new Audio('./assets/audio/win.mp3'),
        lose: new Audio('./assets/audio/lose.mp3'),
        click: new Audio('./assets/audio/click.mp3'),
        blackjack: new Audio('./assets/audio/blackjack.mp3')
    };

    // --- Core Functions ---

    function createDeck() {
        deck = [];
        for (const suit of SUITS) {
            for (const rank of RANKS) {
                deck.push({ rank, suit, value: VALUES[rank] });
            }
        }
        // Shuffle deck (Fisher-Yates algorithm)
        for (let i = deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [deck[i], deck[j]] = [deck[j], deck[i]];
        }
    }

    function calculateHandValue(hand) {
        let value = 0;
        let aceCount = 0;
        for (const card of hand) {
            value += card.value;
            if (card.rank === 'A') {
                aceCount++;
            }
        }
        // Adjust for Aces if value > 21
        while (value > 21 && aceCount > 0) {
            value -= 10; // Change Ace value from 11 to 1
            aceCount--;
        }
        return value;
    }

    function renderCard(card, isHidden = false) {
        const cardDiv = document.createElement('div');
        cardDiv.classList.add('card');

        if (isHidden) {
            cardDiv.classList.add('hidden');
            // Optionally add content for screen readers or if image fails
            // cardDiv.innerHTML = `<span class="visually-hidden">Hidden Card</span>`;
        } else {
            const rankDiv = document.createElement('div');
            rankDiv.classList.add('rank');
            rankDiv.textContent = card.rank;

            const suitDiv = document.createElement('div');
            suitDiv.classList.add('suit');
            suitDiv.textContent = card.suit;

            if (['♥', '♦'].includes(card.suit)) {
                cardDiv.classList.add('red');
            }

            cardDiv.appendChild(rankDiv);
            cardDiv.appendChild(suitDiv);
            // Optional: Add rank/suit again for bottom corner (requires more CSS)
            // const rankBottom = rankDiv.cloneNode(true);
            // const suitBottom = suitDiv.cloneNode(true);
            // rankBottom.classList.add('rank-bottom');
            // suitBottom.classList.add('suit-bottom');
            // cardDiv.appendChild(rankBottom);
            // cardDiv.appendChild(suitBottom);
        }
        return cardDiv;
    }

    function renderHands(revealDealer = false) {
        // Player Hand
        playerHandDiv.innerHTML = '';
        playerHand.forEach(card => playerHandDiv.appendChild(renderCard(card)));
        playerScoreSpan.textContent = calculateHandValue(playerHand);

        // Dealer Hand
        dealerHandDiv.innerHTML = '';
        dealerHand.forEach((card, index) => {
            // Hide the first card unless revealDealer is true
            dealerHandDiv.appendChild(renderCard(card, index === 0 && !revealDealer));
            playSound('card')
        });

        // Show dealer score only if revealed
        if (revealDealer) {
            dealerScoreSpan.textContent = calculateHandValue(dealerHand);
        } else {
            // Show score based on the visible card only
            dealerScoreSpan.textContent = dealerHand.length > 0 ? VALUES[dealerHand[1].rank] : 0; // Show value of second card
        }
    }

    function updateBalanceDisplay() {
        balanceSpan.textContent = balance;
        betInput.max = balance; // Don't allow betting more than balance
    }

    function setStatus(message) {
        statusDiv.textContent = message;

    }

    function updateButtonStates(canBet, canPlay) {
        placeBetBtn.disabled = !canBet || gameInProgress;
        betInput.disabled = !canBet || gameInProgress;
        restartBtn.disabled = !canBet || gameInProgress; // Restart enables betting

        hitBtn.disabled = !canPlay;
        standBtn.disabled = !canPlay;
        // Enable double only if player can play, has 2 cards, and enough balance
        doubleBtn.disabled = !(canPlay && playerHand.length === 2 && balance >= currentBet);
    }

    function checkForBlackjack() {
        const playerValue = calculateHandValue(playerHand);
        const dealerValue = calculateHandValue(dealerHand);

        if (playerValue === 21 && playerHand.length === 2) {
            // Player Blackjack
            if (dealerValue === 21 && dealerHand.length === 2) {
                // Push (both have Blackjack)
                endRound("Push! Both have Blackjack.", 0); // 0 for push
            } else {
                // Player wins with Blackjack (usually pays 3:2)
                endRound("Blackjack! You win!", 1.5); // 1.5 for 3:2 payout
                playSound('blackjack');
            }
            return true; // Game ended
        }
        // Only check dealer blackjack if player doesn't have one (dealer reveals later otherwise)
        // Note: In some rules, dealer checks for BJ immediately if showing Ace or 10.
        // We'll simplify and check only *after* player BJ check fails here.
        if (dealerValue === 21 && dealerHand.length === 2) {
            // Dealer Blackjack (player did not have one)
            renderHands(true); // Reveal dealer hand
            endRound("Dealer has Blackjack. You lose.", -1); // -1 for loss
            playSound("lose")
            return true; // Game ended
        }

        return false; // No Blackjack, game continues
    }


    function endRound(message, payoutMultiplier) {
        gameInProgress = false;
        renderHands(true); // Reveal dealer's hand
        setStatus(message);

        if (payoutMultiplier > 0) { // Win or Blackjack
            balance += currentBet + (currentBet * payoutMultiplier);
        } else if (payoutMultiplier === 0) { // Push
            balance += currentBet;
        }
        // If payoutMultiplier < 0 (loss), balance remains reduced from the bet

        currentBet = 0; // Reset bet for next round
        updateBalanceDisplay();
        updateButtonStates(true, false); // Enable betting, disable playing

        if (balance < 10) { // Check if out of money
            setStatus(message + " You're low on funds!");
            // Optionally disable betting if truly out
            if (balance <= 0) {
                setStatus(message + " Game Over! You're out of money.",);
                updateButtonStates(false, false); // Disable everything
            }
        }
    }

    // --- Game Flow Functions ---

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

        renderHands(false); // Initial render, hide dealer's first card
        updateButtonStates(false, true); // Disable betting, enable playing

        // Check for immediate Blackjacks
        if (!checkForBlackjack()) {
            setStatus("Your turn. Hit, Stand, or Double?");
        }
    }

    function hit() {
        if (!gameInProgress) return;

        playerHand.push(deck.pop());
        renderHands(false); // Don't reveal dealer yet
        // playSound('card');

        const playerValue = calculateHandValue(playerHand);
        if (playerValue > 21) {
            endRound("Bust! You lose.", -1); // -1 for loss
            playSound("lose")
        } else {
            // Player can no longer double after hitting
            doubleBtn.disabled = true;
            setStatus("Hit or Stand?");
        }
    }

    function stand() {
        if (!gameInProgress) return;
        updateButtonStates(false, false); // Disable player actions during dealer's turn
        setStatus("Dealer's turn...");
        dealerPlay();
    }

    function doubleDown() {
        if (!gameInProgress || playerHand.length !== 2 || balance < currentBet) {
            return; // Should already be disabled, but double-check
        }

        balance -= currentBet; // Deduct the additional bet
        currentBet *= 2;
        updateBalanceDisplay();
        setStatus(`Doubled down for ${currentBet}! Dealing one card...`);

        // Deal one more card to player
        playerHand.push(deck.pop());
        renderHands(false); // Show the new card

        const playerValue = calculateHandValue(playerHand);
        if (playerValue > 21) {
            endRound(`Bust on double down! You lose ${currentBet}.`, -1);
            playSound('lose');
        } else {
            // Player must stand after doubling down
            updateButtonStates(false, false); // Disable player actions
            setStatus(`You have ${playerValue}. Dealer's turn...`);
            dealerPlay();
        }
    }

    async function dealerPlay() { // Make dealerPlay async
        renderHands(true); // Reveal dealer's hand now
        console.log("dealerPlay");
        let dealerValue = calculateHandValue(dealerHand);
        setStatus(`Dealer has ${dealerValue}.`);

        // Dealer hits on 16 or less (standard rule)
        while (dealerValue < 17) {
            setStatus(`Dealer hits...`);
            await new Promise(resolve => setTimeout(resolve, 800)); // Introduce a delay
            dealerHand.push(deck.pop());
            renderHands(true);
            dealerValue = calculateHandValue(dealerHand);
            setStatus(`Dealer has ${dealerValue}.`);

            // Check if dealer busts during the loop
            if (dealerValue > 21) {
                endRound("Dealer busts! You win!", 1); // 1 for standard win
                playSound('win');
                return; // Exit the function
            }
        }

        // If dealer didn't bust, compare hands
        const playerValue = calculateHandValue(playerHand);
        setStatus(`Dealer stands with ${dealerValue}. You have ${playerValue}.`);

        if (playerValue > dealerValue) {
            endRound("You win!", 1);
            playSound('win')
        } else if (playerValue < dealerValue) {
            endRound("Dealer wins.", -1);
            playSound('lose')
        } else {
            endRound("Push!", 0);
        }
    }


    // --- Event Listeners ---
    placeBetBtn.addEventListener('click', placeBet);
    restartBtn.addEventListener('click', () => {
        // Reset UI elements for a new bet if game is not in progress
        if (!gameInProgress) {
            playerHandDiv.innerHTML = '';
            dealerHandDiv.innerHTML = '';
            playerScoreSpan.textContent = '0';
            dealerScoreSpan.textContent = '0';
            setStatus('Place your bet for the next round!');
            updateButtonStates(true, false); // Enable betting
            // Maybe reset bet amount to default?
            // betInput.value = 100;
        }
        // It doesn't actually place a bet, just readies the UI.
    });
    hitBtn.addEventListener('click', hit);
    standBtn.addEventListener('click', stand);
    doubleBtn.addEventListener('click', doubleDown);

    // --- Initial Setup ---
    updateBalanceDisplay();
    setStatus("Place your bet to start the game!");
    updateButtonStates(true, false); // Start with betting enabled

    // --- Sound Effects ---
    function playSound(name) {
        if (sounds[name]) {
            sounds[name].currentTime = 0;
            sounds[name].play().catch(e => console.log(`Sound error: ${e.message}`));
        }
    }
});

