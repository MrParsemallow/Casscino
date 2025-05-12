// Get references to the canvas, button, and result elements
const canvas = document.getElementById('wheelCanvas');
const ctx = canvas.getContext('2d');
const spinButton = document.getElementById('spinButton');
const resultBox = document.getElementById('result');

// Define the segments of the wheel with colors and text
const segments = [
    { text: '100', color: '#FF6347' }, // Tomato
    { text: '200', color: '#FFD700' },  // Gold
    { text: 'LOSE', color: '#6495ED' }, // CornflowerBlue
    { text: '500', color: '#DA70D6' }, // Orchid
    { text: 'DOUBLE', color: '#32CD32' }, // LimeGreen
    { text: '50', color: '#FFA07A' },  // LightSalmon
    { text: 'LOSE', color: '#20B2AA' }, // LightSeaGreen
    { text: '300', color: '#87CEFA' }  // LightSkyBlue
];

const numSegments = segments.length;
const arcSize = 2 * Math.PI / numSegments; // Angle of each segment in radians
// Initialize currentRotation to 0. This variable will now track the TOTAL accumulated rotation.
let currentRotation = 0;
let isSpinning = false; // Flag to prevent multiple spins at once

// Function to draw the wheel segments and text onto the canvas
function drawWheel() {
    const wheelRadius = canvas.width / 2;
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Clear the canvas
    ctx.save(); // Save the current drawing state
    ctx.translate(wheelRadius, wheelRadius); // Move the origin to the center of the canvas
    // We don't apply rotation here anymore. The rotation is handled by the CSS transform on the canvas element.
    // The drawing is always done relative to the canvas's current (potentially rotated) state.

    for (let i = 0; i < numSegments; i++) {
        const segment = segments[i];
        const startAngle = i * arcSize;
        const endAngle = (i + 1) * arcSize;

        // Draw segment arc
        ctx.beginPath();
        ctx.arc(0, 0, wheelRadius, startAngle, endAngle);
        ctx.lineTo(0, 0); // Draw line from the end of the arc to the center
        ctx.fillStyle = segment.color; // Set segment background color
        ctx.fill(); // Fill the segment
        ctx.stroke(); // Add a border to the segment

        // Draw text for the segment
        ctx.save(); // Save the current state before rotating for text
        // Rotate to the middle of the segment, adjusted for text orientation (upright)
        ctx.rotate(startAngle + arcSize / 2 + Math.PI / 2);
        ctx.textAlign = 'center'; // Center the text horizontally
        ctx.fillStyle = 'black'; // Text color
        ctx.font = 'bold 24px Arial'; // Larger font size
        // Position text away from the center along the segment
        ctx.fillText(segment.text, 0, -wheelRadius * 0.7);
        ctx.restore(); // Restore state after drawing text
    }

    ctx.restore(); // Restore the initial drawing state
}

// Function to handle the wheel spinning animation and result
function spinWheel() {
    // Prevent spinning if already spinning
    if (isSpinning) return;

    isSpinning = true;
    spinButton.disabled = true; // Disable button during spin
    resultBox.textContent = 'Spinning...'; // Update result box text

    // Determine the winning segment index randomly
    const winningSegmentIndex = Math.floor(Math.random() * numSegments);
    const winningSegment = segments[winningSegmentIndex];

    // Calculate the target angle in radians relative to the wheel's original orientation (0 is right, increasing clockwise)
    // The pointer is visually at the top (-PI/2 radians relative to the canvas drawing origin).
    // Segments are drawn clockwise starting from 0 radians (right).
    // Segment i covers angles from i*arcSize to (i+1)*arcSize.
    // The center of segment i is at i*arcSize + arcSize/2.
    // We want to rotate the wheel so that segment i's center aligns with the pointer (-PI/2).
    // The angle of the segment center relative to the pointer is (i*arcSize + arcSize/2) - (-PI/2) = i*arcSize + arcSize/2 + PI/2.
    // We want this relative angle to be 0 after rotation.
    // The rotation needed from the wheel's original orientation to bring segment i's center to the top is:
    // targetRotationFromZero = (-Math.PI / 2) - (winningSegmentIndex * arcSize + arcSize / 2);
    // We need to normalize this angle to be between 0 and 2*PI for calculation purposes.
    // A simpler way: calculate the target angle relative to the wheel's starting position (0 radians = right).
    // The pointer is at the top, which is 270 degrees clockwise from the starting position (right).
    // The center of segment `winningSegmentIndex` is at `winningSegmentIndex * (360 / numSegments) + (360 / numSegments) / 2` degrees.
    // To align the center of the winning segment with the pointer (270 degrees), the wheel needs to rotate
    // such that the angle `winningSegmentIndex * degreesPerSegment + degreesPerSegment / 2` moves to `270`.
    // The required rotation amount from the original position is `270 - (winningSegmentIndex * degreesPerSegment + degreesPerSegment / 2)`.
    // Let's convert this target angle to radians.
    const degreesPerSegment = 360 / numSegments;
    const targetAngleDegrees = 270 - (winningSegmentIndex * degreesPerSegment + degreesPerSegment / 2);
    const targetAngleRadians = targetAngleDegrees * Math.PI / 180;

    // Calculate the rotation needed from the *current visual position* to the target angle.
    // The current visual angle relative to the original orientation is `currentRotation % (2 * Math.PI)`.
    // The rotation needed to move from the current visual angle to the target angle is:
    let rotationToTarget = (targetAngleRadians - (currentRotation % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);

    // If the rotation to the target is very small (e.g., already close), add a full rotation to make it visible.
    // This prevents scenarios where the wheel barely moves if it's already very close to the winning segment.
    if (rotationToTarget < arcSize / 4) { // Check if within a quarter segment
        rotationToTarget += 2 * Math.PI;
    }


    // Add multiple full rotations for a dramatic spin effect.
    const extraRotationsRadians = 5 * 2 * Math.PI; // 5 full rotations in radians
    const totalSpinRotation = extraRotationsRadians + rotationToTarget;

    // The new total absolute rotation will be the current total rotation plus the rotation needed for this spin.
    const newTotalRotation = currentRotation + totalSpinRotation;

    // Apply the new total rotation using CSS transform property on the canvas element
    canvas.style.transform = `rotate(${newTotalRotation}rad)`;

    // Update currentRotation to the new total rotation for the next spin
    currentRotation = newTotalRotation;


    const duration = 6000; // Spin duration in milliseconds (should match CSS transition duration)

    // Use a timeout to wait for the CSS transition to finish before revealing the result
    setTimeout(() => {
        isSpinning = false;
        spinButton.disabled = false; // Re-enable button
        const result = winningSegment.text;
        resultBox.textContent = `Result: ${result}!`; // Display the result

        // Handle win/lose logic and balance update
        if (!isNaN(parseInt(result))) {
            // If the result is a number (a winning amount)
            const winAmount = parseInt(result);
            userBalance += winAmount; // Update local balance (needs backend sync)
            resultBox.textContent = `You won ${winAmount}! Your new balance: ${userBalance}`;
            updateBalanceOnWin(userBalance); // Call backend update function to sync balance
        } else if (result === 'DOUBLE') {
            // Example: Define what 'DOUBLE' means in terms of winning amount
            const doubleAmount = 200; // Example amount for 'DOUBLE'
            userBalance += doubleAmount;
            resultBox.textContent = `You got DOUBLE! You won ${doubleAmount}! Your new balance: ${userBalance}`;
            updateBalanceOnWin(userBalance);
        }
        else if (result === 'LOSE') {
            // If the result is 'LOSE'
            resultBox.textContent = `You landed on LOSE! Try again!`;
            // Optionally deduct a small amount for losing in a real casino scenario
            // userBalance -= 10; // Example deduction
            // updateBalanceOnWin(userBalance); // Call backend update if balance is deducted
        }

    }, duration); // The timeout duration matches the CSS transition duration
}

// Function to update balance on the backend (placeholder)
function updateBalanceOnWin(newBalance) {
    // This function simulates the fetch request to your backend.
    // In a real EJS application, this would communicate with your server
    // to persist the new user balance in your database.
    console.log(`Attempting to update balance to: ${newBalance}`);
    // Example fetch call (uncomment and adjust for your backend endpoint)
    /*
    fetch('/games/update-balance', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ newBalance: newBalance })
    })
        .then(res => res.json())
        .then(data => {
            console.log('✅ Balance updated:', data);
            // You might want to update the displayed balance on the page here
            // if you have a separate element for displaying the balance.
        })
        .catch(err => console.error('❌ Balance update failed:', err));
    */
}

// Initial setup function to draw the wheel and set up event listeners
function initGame() {
    // Resize canvas to fit its container while maintaining aspect ratio
    const wrapper = canvas.parentElement;
    canvas.width = wrapper.clientWidth;
    canvas.height = wrapper.clientWidth; // Keep it square

    drawWheel(); // Draw the wheel initially

    // Add event listener to the spin button
    spinButton.addEventListener('click', spinWheel);

    // Optional: Redraw wheel on window resize to maintain responsiveness
    window.addEventListener('resize', () => {
        canvas.width = wrapper.clientWidth;
        canvas.height = wrapper.clientWidth;
        drawWheel(); // Redraw the wheel after resizing
    });
}

// Initialize the game when the window loads
window.onload = initGame;
