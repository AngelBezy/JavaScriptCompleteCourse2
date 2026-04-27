
if (result === "You Win."){
    score.wins++;
}
else if (result === "You Lose."){
    score.losses++;
}
else if (result === "It's a Tie."){
    score.ties++;
}
localStorage.setItem("score", JSON.stringify("score"))
updateScoreElement();

if (result === "You Win."){
    score.wins++
}
else if (result === "You Lose."){
    score.losses++
}
else if (result === "It's a Tie."){
    score.ties++
}
localStorage.setItem("score", JSON.stringify("score"));