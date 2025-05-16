const symbols = ["🍒", "🍋", "🍊", "🍇", "🔔", "⭐", "7️⃣", "💎"];
const rows = 3;
const cols = 3;

function getRandomSymbol() {
    return symbols[Math.floor(Math.random() * symbols.length)];
}

function createStrip(symbolsList) {
    return symbolsList.map(sym => `<div class="symbol">${sym}</div>`).join('');
}

function spin() {
    const grid = [];

    // Clear message
    const message = document.getElementById("message");
    message.textContent = "";

    for (let col = 0; col < cols; col++) {
        const strip = document.getElementById(`strip-${col}`);
        strip.innerHTML = createStrip([...symbols, ...symbols]); // doubled for smooth animation
        strip.style.animation = "spin 1s linear infinite";

        // Stop each reel at staggered times
        setTimeout(() => {
            strip.style.animation = "none";
            // Pick 3 final symbols and show them
            const selected = [];
            let stripHTML = '';
            for (let row = 0; row < rows; row++) {
                const symbol = getRandomSymbol();
                selected.push(symbol);
                stripHTML += `<div class="symbol" id="symbol-${row}-${col}">${symbol}</div>`;
            }
            grid.push(selected);
            strip.innerHTML = stripHTML;
        }, 1000 + col * 300); // stagger stop times
    }

    // Evaluate wins after all reels stop
    setTimeout(() => {
        if (grid.length < 3) return; // wait until all are ready

        const wins = [];

        // Rows
        for (let row = 0; row < 3; row++) {
            const a = grid[0][row];
            const b = grid[1][row];
            const c = grid[2][row];
            if (a === b && b === c) {
                wins.push(`Row ${row + 1}`);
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
            [0, 1, 2].forEach(i => {
                const el = document.getElementById(`symbol-${i}-${i}`);
                if (el) el.classList.add('highlight');
            });
        }

        // Diagonal ↙
        if (grid[0][2] === grid[1][1] && grid[1][1] === grid[2][0]) {
            wins.push("Diagonal ↙");
            [0, 1, 2].forEach(i => {
                const el = document.getElementById(`symbol-${i}-${2 - i}`);
                if (el) el.classList.add('highlight');
            });
        }

        if (wins.length > 0) {
            message.textContent = `🎉 Win on: ${wins.join(", ")}!`;
            message.style.color = "green";
        } else {
            message.textContent = "😢 Try again!";
            message.style.color = "red";
        }
    }, 2000); // wait for last reel to stop
}