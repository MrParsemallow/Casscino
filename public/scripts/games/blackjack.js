document.addEventListener('DOMContentLoaded', () => {
    // --- Constants for card deck ---
    const SUITS = ['♠', '♥', '♦', '♣'];                              // Four suits in a standard deck
    const RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A']; // Card ranks
    const VALUES = {                                                // Blackjack values for each rank
        '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9, '10': 10,
        'J': 10, 'Q': 10, 'K': 10, 'A': 11
    };

    // --- State variables ---
    let deck = [];                // Current shuffled deck
    let playerHand = [];          // Player’s cards
    let dealerHand = [];          // Dealer’s cards
    let balance = user.balance;   // Player’s current balance (injected from server)
    let currentBet = 0;           // Bet for this round
    let gameInProgress = false;   // Whether a round is active
    let playerId = user.id;       // Player’s ID for saving results

    // --- DOM elements ---
    const balanceSpan       = document.getElementById('balance');
    const betInput          = document.getElementById('bet-amount');
    const placeBetBtn       = document.getElementById('place-bet-btn');
    const playerHandDiv     = document.getElementById('player-hand');
    const dealerHandDiv     = document.getElementById('dealer-hand');
    const playerScoreSpan   = document.getElementById('player-score');
    const dealerScoreSpan   = document.getElementById('dealer-score');
    const statusDiv         = document.getElementById('status');
    const hitBtn            = document.getElementById('hit-btn');
    const standBtn          = document.getElementById('stand-btn');
    const doubleBtn         = document.getElementById('double-btn');
    const restartBtn        = document.getElementById('restart-btn');

    // --- Sounds ---
    const sounds = {
        deal: new Audio('/assets/audio/deal.mp3'),
        card: new Audio('/assets/audio/card_flip.mp3'),
        win: new Audio('/assets/audio/win.mp3'),
        lose: new Audio('/assets/audio/lose.mp3'),
        click: new Audio('/assets/audio/click.mp3'),
        blackjack: new Audio('/assets/audio/blackjack.mp3')
    };


    // --- Update balance on the server ---
    async function updateBalanceInDB(newBalance) {
        try {
            const res = await fetch('/games/update-balance', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',       // include cookies if using them for auth
                body: JSON.stringify({ newBalance })
            });
            const result = await res.json();
            console.log(result.message);      // Log confirmation
        } catch (err) {
            console.error('❌ Failed to update stats:', err);
        }
    }

    // --- Build and shuffle a new deck ---
    function createDeck() {
        deck = [];
        for (const suit of SUITS) {
            for (const rank of RANKS) {
                deck.push({ rank, suit, value: VALUES[rank] });
            }
        }
        // Fisher–Yates shuffle
        for (let i = deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [deck[i], deck[j]] = [deck[j], deck[i]];
        }
    }

    // --- Calculate the best blackjack value for a hand ---
    function calculateHandValue(hand) {
        let value = 0, aceCount = 0;
        for (const card of hand) {
            value += card.value;
            if (card.rank === 'A') aceCount++;
        }
        // Adjust for aces if busting
        while (value > 21 && aceCount > 0) {
            value -= 10;
            aceCount--;
        }
        return value;
    }

    // --- Render a single card element; hide if needed ---
    function renderCard(card, isHidden = false) {
        const cardDiv = document.createElement('div');
        cardDiv.classList.add('card');
        if (isHidden) {
            cardDiv.classList.add('hidden');  // face-down card
        } else {
            const rankDiv = document.createElement('div');
            rankDiv.classList.add('rank');
            rankDiv.textContent = card.rank;

            const suitDiv = document.createElement('div');
            suitDiv.classList.add('suit');
            suitDiv.textContent = card.suit;

            // red color for hearts/diamonds
            if (['♥', '♦'].includes(card.suit)) cardDiv.classList.add('red');

            cardDiv.appendChild(rankDiv);
            cardDiv.appendChild(suitDiv);
        }
        return cardDiv;
    }

    // --- Render both hands on the page ---
    function renderHands(revealDealer = false) {
        // Player hand
        playerHandDiv.innerHTML = '';
        playerHand.forEach(card => playerHandDiv.appendChild(renderCard(card)));
        playerScoreSpan.textContent = calculateHandValue(playerHand);

        // Dealer hand
        dealerHandDiv.innerHTML = '';
        dealerHand.forEach((card, index) => {
            // hide dealer’s first card unless revealDealer is true
            dealerHandDiv.appendChild(renderCard(card, index === 0 && !revealDealer));
            playSound('card')
        });
        dealerScoreSpan.textContent = revealDealer
            ? calculateHandValue(dealerHand)
            : dealerHand.length > 1 ? VALUES[dealerHand[1].rank] : 0;
    }

    // --- Update balance display and betting limits ---
    function updateBalanceDisplay() {
        balanceSpan.textContent = balance;
        betInput.max = balance;
    }

    // --- Display status messages ---
    function setStatus(message) {
        statusDiv.textContent = message;
    }

    // --- Enable/disable buttons based on state ---
    function updateButtonStates(canBet, canPlay) {
        placeBetBtn.disabled = !canBet || gameInProgress;
        betInput.disabled    = !canBet || gameInProgress;
        restartBtn.disabled  = !canBet || gameInProgress;

        hitBtn.disabled      = !canPlay;
        standBtn.disabled    = !canPlay;
        doubleBtn.disabled   = !(canPlay && playerHand.length === 2 && balance >= currentBet);
    }

    // --- Handle end of round: update balance, server, UI, and save result ---
    function endRound(message, payoutMultiplier) {
        gameInProgress = false;
        renderHands(true);
        setStatus(message);

        let outcome;
        if (payoutMultiplier > 0) {
            // win: return bet + winnings
            balance += currentBet + (currentBet * payoutMultiplier);
            outcome = 'win';
        } else if (payoutMultiplier === 0) {
            // push: return bet only
            balance += currentBet;
            outcome = 'push';
        } else {
            // loss: bet already deducted
            outcome = 'loss';
        }

        currentBet = 0;
        updateBalanceDisplay();
        updateBalanceInDB(balance).catch(err => console.error("Balance update failed:", err));
        updateButtonStates(true, false);

        // Warn or end game if balance low/empty
        if (balance < 10) {
            setStatus(message + " You're low on funds!");
            if (balance <= 0) {
                setStatus(message + " Game Over! You're out of money.");
                updateButtonStates(false, false);
            }
        }

        // Prepare game result object
        const gameResult = {
            roomId: 1,
            playerId,
            playerCards: playerHand,
            dealerCards: dealerHand,
            result: outcome
        };

        // Send result to server
        fetch('/games/save-result', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(gameResult)
        })
            .then(res => res.json())
            .then(data => console.log("✅ Game result saved:", data))
            .catch(err => console.error("❌ Failed to save result:", err));
    }

    // --- Place a bet and start a new round ---
    function placeBet() {
        if (gameInProgress) return;
        const betAmount = parseInt(betInput.value);
        // Validate bet: numeric, within limits, meets minimum
        if (isNaN(betAmount) || betAmount < 10 || betAmount > balance) {
            setStatus("Invalid bet amount. Min: 10, Max: " + balance);
            return;
        }
        if (balance < 10) {
            setStatus("Not enough balance to play!");
            return;
        }
        // Deduct bet immediately
        balance -= betAmount;
        currentBet = betAmount;
        updateBalanceInDB(balance).catch(err => console.error("Balance update failed:", err));
        updateBalanceDisplay();
        setStatus(`Bet ${currentBet} placed. Good luck!`);
        startGame();
    }

    // --- Initialize a round: shuffle, deal two cards each, update UI ---
    async function startGame() {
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
    // --- Check for a Blackjack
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


    // --- Player takes a hit ---
    function hit() {
        if (!gameInProgress) return;
        playerHand.push(deck.pop());
        renderHands(false);

        const playerValue = calculateHandValue(playerHand);
        if (playerValue > 21) {
            endRound("Bust! You lose.", -1);
            playSound('lose');
        } else {
            doubleBtn.disabled = true;
            setStatus("Hit or Stand?");
        }
    }

    // --- Player stands: dealer’s turn starts ---
    function stand() {
        if (!gameInProgress) return;
        updateButtonStates(false, false);
        setStatus("Dealer's turn...");
        dealerPlay();
    }

    // --- Player doubles down: doubles bet, one more card, then dealer ---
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
            playSound('lose');
        } else {
            updateButtonStates(false, false);
            setStatus(`You have ${playerValue}. Dealer's turn...`);
            dealerPlay();
        }
    }

    // --- Dealer plays automatically, hitting until at least 17 ---
    async function dealerPlay() {
        renderHands(true);
        let dealerValue = calculateHandValue(dealerHand);
        setStatus(`Dealer has ${dealerValue}.`);

        while (dealerValue < 17) {
            setStatus(`Dealer hits...`);
            await new Promise(resolve => setTimeout(resolve, 800)); // pause for effect
            dealerHand.push(deck.pop());
            renderHands(true);
            dealerValue = calculateHandValue(dealerHand);
            setStatus(`Dealer has ${dealerValue}.`);

            if (dealerValue > 21) {
                endRound("Dealer busts! You win!", 1);
                playSound('win');
                return;
            }
        }

        // Compare final hands
        const playerValue = calculateHandValue(playerHand);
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

    // --- Attach event listeners to buttons ---
    placeBetBtn.addEventListener('click', placeBet);

    restartBtn.addEventListener('click', () => {
        if (!gameInProgress) {
            // Reset UI for next round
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


    // --- Sound Effects ---
    function playSound(name) {
        if (sounds[name]) {
            sounds[name].currentTime = 0;
            sounds[name].play().catch(e => console.log(`Sound error: ${e.message}`));
        }
    }
});




