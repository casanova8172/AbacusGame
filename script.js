
// State Management
let targetNumber = 0;
// Index 0: Units, 1: Tens, 2: Hundreds, 3: Thousands, 4: Ten Thousands
let rodCounts = [0, 0, 0, 0, 0];
const rodLabels = ["Units", "Tens", "Hundreds", "Thousands", "Ten Thousands"];

const abacusContainer = document.getElementById('abacus-container');
const targetDisplay = document.getElementById('target-display');
const currentValueDisplay = document.getElementById('current-value');
const statusMessage = document.getElementById('status-message');

// Initialize Game
function init() {
    renderAbacus();
    resetGame();
}

function resetGame() {
    // Generate random number up to 5 digits (1 to 99,999)
    targetNumber = Math.floor(Math.random() * 99999) + 1;
    targetDisplay.textContent = targetNumber.toLocaleString().padStart(5, '0').replace(/,/g, '');

    // Reset state
    rodCounts = [0, 0, 0, 0, 0];
    updateUI();
}

function renderAbacus() {
    abacusContainer.innerHTML = '';
    rodLabels.forEach((label, index) => {
        const rodWrapper = document.createElement('div');
        rodWrapper.className = "flex flex-col items-center flex-1 relative";

        rodWrapper.innerHTML = `
                    <button onclick="changeBead(${index}, 1)" class="mb-4 bg-green-500 hover:bg-green-600 text-white w-8 h-8 rounded-full font-bold flex items-center justify-center shadow-md">+</button>
                    
                    <div class="relative w-12 h-56 flex flex-col-reverse items-center pb-2">
                        <div class="rod-line"></div>
                        <div id="beads-container-${index}" class="z-10 flex flex-col-reverse gap-1">
                            <!-- Beads injected here -->
                        </div>
                    </div>

                    <button onclick="changeBead(${index}, -1)" class="mt-4 bg-red-500 hover:bg-red-600 text-white w-8 h-8 rounded-full font-bold flex items-center justify-center shadow-md">-</button>
                    <span class="mt-2 text-xs font-bold text-amber-900 uppercase">${label}</span>
                `;
        abacusContainer.appendChild(rodWrapper);
    });
}

/**
 * Core Logic: Handles adding/removing beads and Carry-over
 * @param {number} index - The rod index (0-4)
 * @param {number} delta - +1 or -1
 */
function changeBead(index, delta) {
    if (delta === 1) {
        rodCounts[index]++;

        // Logic for "Carrying Over"
        // If rod exceeds 9, reset to 0 and add 1 to the next higher place value
        if (rodCounts[index] > 9) {
            rodCounts[index] = 0;
            if (index < 4) {
                changeBead(index + 1, 1); // Recursive carry
            }
        }
    } else {
        // Remove bead logic - capped at 0
        if (rodCounts[index] > 0) {
            rodCounts[index]--;
        }
    }
    updateUI();
}

function calculateCurrentValue() {
    return rodCounts.reduce((acc, count, index) => {
        return acc + (count * Math.pow(10, index));
    }, 0);
}

function updateUI() {
    const currentTotal = calculateCurrentValue();
    currentValueDisplay.textContent = currentTotal.toLocaleString();

    // Update physical beads for each rod
    rodCounts.forEach((count, index) => {
        const container = document.getElementById(`beads-container-${index}`);
        container.innerHTML = '';
        for (let i = 0; i < count; i++) {
            const bead = document.createElement('div');
            bead.className = "bead bg-amber-600 border border-amber-800 shadow-inner";
            container.appendChild(bead);
        }
    });

    // Check Win Condition
    if (currentTotal === targetNumber) {
        statusMessage.textContent = "🎉 You matched the number!";
        statusMessage.className = "mt-2 font-bold text-lg text-green-600 animate-bounce";
    } else {
        statusMessage.textContent = "Keep adjusting the beads.";
        statusMessage.className = "mt-2 font-medium text-lg text-slate-500";
    }
}

// Run on load
init();
