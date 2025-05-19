    const symbols = ["🍒", "🍋", "🍊", "🍇", "🔔", "⭐", "7️⃣", "💎"];
    const rows = 3;
    const cols = 3;
    let bet = 0;

    let balance = user.balance;

    const winMultipliers = {
        row: 2,
        diagonal: 3
    };

    const symbolMultipliers = {
        "7️⃣": 1000,
        "💎": 100,
        "⭐": 10,
        "🔔": 2,
    }

    const balanceSpan = document.getElementById('balance');
    const spin1Button = document.querySelector('#spin1');
    const spin10Button = document.querySelector('#spin10');
    const spin20Button = document.querySelector('#spin20');
    const spin30Button = document.querySelector('#spin30');
    const spin100Button = document.querySelector('#spin100');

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

    function getRandomSymbol() {
        return symbols[Math.floor(Math.random() * symbols.length)];
    }

    function createStrip(symbolsList) {
        return symbolsList.map(sym => `<div class="symbol">${sym}</div>`).join('');
    }

    // --- Update balance display and betting limits ---
    function updateBalanceDisplay() {
        balanceSpan.textContent = balance;
    }

    function setButtonStateWithBalance() {
        const spinOptions = [1, 10, 20, 30, 100];

        spinOptions.forEach(amount => {
            document.getElementById("spin"+amount).disabled = balance < amount ? true : false;
        })
    }

    function disableButtons(){
        spin1Button.disabled = true;
        spin10Button.disabled = true;
        spin20Button.disabled = true;
        spin30Button.disabled = true;
        spin100Button.disabled = true;
    }

    // Sound references
    const spinSound = document.getElementById("spinSound");
    const winSound = document.getElementById("winSound");
    const startSound = document.getElementById("startSound");

    function fadeOutAudio(audio, duration = 1000) {
        const steps = 20;
        const stepTime = duration / steps;
        const volumeStep = audio.volume / steps;

        let currentStep = 0;
        const fadeInterval = setInterval(() => {
            currentStep++;
            audio.volume = Math.max(audio.volume - volumeStep, 0);

            if (currentStep >= steps) {
                clearInterval(fadeInterval);
                audio.pause();
                audio.currentTime = 0;
            }
        }, stepTime);
    }

    function spin(betAmount) {
        startSound.volume = 0.5;
        startSound.currentTime = 0;
        startSound.play();
        disableButtons();
        spinSound.volume = 0.3;
        spinSound.currentTime = 0;
        spinSound.play();
        setTimeout(() => {
            fadeOutAudio(spinSound, 800); // fade out over 800ms
        }, 1200);

        const grid = [];
        bet = betAmount;
        balance -= bet;

        updateBalanceInDB(balance).catch(err => console.error("Balance update failed:", err));
        updateBalanceDisplay();

        const message = document.getElementById("message");
        message.textContent = "Good Luck!";

        for (let col = 0; col < cols; col++) {
            const strip = document.getElementById(`strip-${col}`);
            strip.innerHTML = createStrip([...symbols, ...symbols]);
            strip.style.animation = "spin 1s linear infinite";

            setTimeout(() => {
                strip.style.animation = "none";
                const selected = [];
                let stripHTML = '';
                for (let row = 0; row < rows; row++) {
                    const symbol = getRandomSymbol();
                    selected.push(symbol);
                    stripHTML += `<div class="symbol" id="symbol-${row}-${col}">${symbol}</div>`;
                }
                grid.push(selected);
                strip.innerHTML = stripHTML;

            }, 1000 + col * 300);
        }

        // Evaluate wins after all reels stop
        setTimeout(() => {
            if (grid.length < 3) return; // wait until all are ready

            const wins = [];
            let totalMultiplier = 0
            // Rows
            for (let row = 0; row < 3; row++) {
                const a = grid[0][row];
                const b = grid[1][row];
                const c = grid[2][row];
                if (a === b && b === c) {
                    wins.push(`Row ${row + 1}`);
                    totalMultiplier += winMultipliers.row;

                    // Check for special bonuses
                    if(symbolMultipliers[a]){
                        totalMultiplier += symbolMultipliers[a];
                    }

                    // Highlight this row
                    for (let col = 0; col < 3; col++) {
                        const el = document.getElementById(`symbol-${row}-${col}`);
                        if (el) el.classList.add('highlight');
                    }
                }
            }

            // Diagonal ↘
            if (grid[0][0] === grid[1][1] && grid[1][1] === grid[2][2]) {
                wins.push("Diagonal ↘");
                const symbol = grid[0][0]
                totalMultiplier += winMultipliers.diagonal;

                // Check for special bonuses
                if(symbolMultipliers[symbol]){
                    totalMultiplier += symbolMultipliers[symbol];
                }

                [0, 1, 2].forEach(i => {
                    const el = document.getElementById(`symbol-${i}-${i}`);
                    if (el) el.classList.add('highlight');
                });
            }

            // Diagonal ↙
            if (grid[0][2] === grid[1][1] && grid[1][1] === grid[2][0]) {
                wins.push("Diagonal ↙");
                const symbol = grid[0][2];
                totalMultiplier += winMultipliers.diagonal;

                if (symbolMultipliers[symbol]) {
                    totalMultiplier += symbolMultipliers[symbol];
                }
                [0, 1, 2].forEach(i => {
                    const el = document.getElementById(`symbol-${i}-${2 - i}`);
                    if (el) el.classList.add('highlight');
                });
            }

            const totalWin = bet * totalMultiplier;

            if (wins.length > 0) {
                balance += totalWin;
                updateBalanceInDB(balance).catch(err => console.error("Balance update failed:", err));
                updateBalanceDisplay();
                setButtonStateWithBalance();
                winSound.currentTime = 0;
                winSound.play();
                message.textContent = `🎉 Win on: ${wins.join(", ")}! You won ${totalWin}€`;
                message.style.color = "green";
            } else {
                setButtonStateWithBalance();
                message.textContent = "😢 Try again!";
                message.style.color = "red";
            }
        }, 2000); // wait for last reel to stop
    }

