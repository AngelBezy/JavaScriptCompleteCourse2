// Initialize score and round with safe localStorage retrieval
const defaultScore = { wins: 0, losses: 0, ties: 0 };
let score;
let round; // Declare round here

try {
    const storedScore = localStorage.getItem("score");
    score = storedScore ? JSON.parse(storedScore) : { ...defaultScore };

    // TWEAK: Load round count from localStorage, default to 0 if not found
    const storedRound = localStorage.getItem("round");
    round = storedRound ? parseInt(storedRound) : 0;
} catch (e) {
    score = { ...defaultScore };
    round = 0;
}

document.getElementById('roundResult').textContent = "";

const MOVES = ['Rock', 'Paper', 'Scissors'];

// Win matrix: key beats value
const WIN_MATRIX = {
    'Rock': 'Scissors',
    'Paper': 'Rock',
    'Scissors': 'Paper'
};
// Computer VS Computer Auto Play:
let isAutoPlay = false;
let intervalId;

function autoPlay(){
    if (!isAutoPlay){
        intervalId = setInterval(function (){
            const playerMove = pickPcMove();
            playGame(playerMove);
        }, 3000);
        isAutoPlay = true;
    }
    else {
        clearInterval(intervalId);
        isAutoPlay = false;
    }
}
// Playing with keyboard
document.body.addEventListener("keydown", (event) => {
    if (event.key === "r"){
        playGame("Rock");
    }
    else if (event.key === "p"){
        playGame("Paper");
    }
    else if (event.key === "s"){
        playGame("Scissors");
    }
    else if (event.key === "a"){
        autoPlay();
    }
});

function playGame(playerMove) {
    if (!MOVES.includes(playerMove)) {
        console.error('Invalid move:', playerMove);
        return;
    }

    const pcMove = pickPcMove();
    const result = determineResult(playerMove, pcMove);

    // Update state
    updateScore(result);
    round++;

    // Persist and display
    saveScore();
    updateDisplay(playerMove, pcMove, result);

    return `Round: ${round} You: ${playerMove} VS PC: ${pcMove} Result: ${result}`;
}

function determineResult(player, pc) {
    if (player === pc) {
        document.getElementById("roundResult").style.color = "yellow";
        return "It's a Tie.";
    }
    else if (WIN_MATRIX[player] === pc) {
        document.getElementById("roundResult").style.color = "lightgreen";
        return "You Win.";
    }
    else {
        document.getElementById("roundResult").style.color = "red";
        return "You Lose.";
    }
}

function updateScore(result) {
    const key = result === "You Win." ? 'wins' :
        result === "You Lose." ? 'losses' : 'ties';
    score[key]++;
}

function saveScore() {
    try {
        localStorage.setItem("score", JSON.stringify(score));
        // TWEAK: Save round count to localStorage
        localStorage.setItem("round", round.toString());
    } catch (e) {
        console.warn('Failed to save to localStorage:', e);
    }
}

function updateDisplay(playerMove, pcMove, result) {
    // Only update images if moves are provided (not during initial load)
    if (playerMove) {
        document.getElementById('playerMove').src = `images/${playerMove}.png`;
        document.getElementById('pcMove').src = `images/${pcMove}.png`;
        document.getElementById('roundResult').textContent = result;
    }

    document.getElementById('rounds').textContent = `Round: ${round}`;
    updateScoreElement();
}

function updateScoreElement() {
    const scoreElement = document.querySelector(".js-score");
    if (scoreElement) {
        scoreElement.textContent = `Wins: ${score.wins} Losses: ${score.losses} Ties: ${score.ties}`;
    }
}

function resetScore() {
    score = { ...defaultScore };
    round = 0;

    try {
        localStorage.removeItem("score");
        localStorage.removeItem("round"); // TWEAK: Clear round from storage
    } catch (e) {
        console.warn('Failed to clear localStorage:', e);
    }

    document.getElementById('playerMove').src = "images/blank.png";
    document.getElementById('pcMove').src = "images/blank.png";
    document.getElementById('roundResult').textContent = "";
    document.getElementById('rounds').textContent = "Round: 0";

    updateScoreElement();
}

function pickPcMove() {
    return MOVES[Math.floor(Math.random() * MOVES.length)];
}

// Click Event Listeners
document.getElementById("rockBtn").addEventListener("click", () => playGame("Rock"));
document.getElementById("paperBtn").addEventListener("click", () => playGame("Paper"));
document.getElementById("scissorsBtn").addEventListener("click", () => playGame("Scissors"));

document.getElementById("resetBtn").addEventListener("click", () => resetScore());
document.getElementById("autoPlayBtn").addEventListener("click", () => autoPlay());

// Initialize display on load
// TWEAK: Call updateDisplay with nulls to show the loaded Round and Score without changing images
updateDisplay(null, null, "");

// Toggle button logic
document.getElementById("autoPlayBtn").addEventListener("click", function ()  {
    if (this.style.backgroundColor === "red") {
        this.style.backgroundColor = "green";
        this.innerText = "Start Auto Play.";
    } else {
        this.style.backgroundColor = "red";
        this.innerText = "Stop Auto Play.";
        this.style.color = "white";
    }
});