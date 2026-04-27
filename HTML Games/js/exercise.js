/*const now = new Date();
// Fill Date Input
document.getElementById('dateField').value = now.toISOString().split('T')[0];
// Fill Time Input
document.getElementById('timeField').value = now.toLocaleTimeString([], {hourCycle: 'h24', hour: '2-digit', minute: '2-digit'});


function updateClock() {
    const now = new Date();
    document.getElementById('clock').innerText = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock(); // Initial call to avoid 1-second delay



greetings();
function greetings(){
    console.log("Hello!");
}
greetings();
const num = 6;
const function1 = function (){
    console.log("Hello");
}
console.log(function1());
function1();
const obj = {
    hum: 8,
    func: function (){
        console.log("Hello World!")
    }
}
console.log(obj.func());
const evenNumArray = [];
for (let i = 0; i < 20; i++){
    if (i % 2 === 0){
        evenNumArray.push(i);
    }
}
const multipliedNum = [];
function multiplier(param){
    for (let i = 0; i < 20; i++){
        multipliedNum.push(param[i])
        console.log(param[i])
    }
}
multiplier(evenNumArray);
console.log(multipliedNum);

function runner (param){
    param();
}
runner(
    function great(){
        console.log("Hello World!");
    }
);
*/
// Asyncronous code:

const btn = document.getElementById("coloredBtn");

// Change on load
btn.style.backgroundColor = "skyblue";

// Change on click
btn.addEventListener(
    "click", () => {
        btn.style.backgroundColor = btn.style.backgroundColor === "orange" ? "blue" : "orange";
    }
);

setTimeout( // Runs once after set time in milliseconds
    function great(){
        console.log("Testing Time Out...!");
    }, 5000
);
setInterval(  // Runs after every set time in milliseconds
    function great(){
        console.log("Testing Time repeater...!");
    }, 1000
);

function colorChanger(){
    let coloredBtn = document.querySelector(".js-color-btn").innerHTML;
    if (coloredBtn === "I am Blue!"){
        document.querySelector(".js-color-btn").innerHTML = "I am Red!";
        const element = document.getElementById("colorBtn");
        element.setAttribute("style", "background-color: blue;");
        }
    else if (coloredBtn === "I am Blue!"){

        document.querySelector(".js-color-btn").innerHTML = "I am Blu!";
        const element = document.getElementById("colorBtn");
        element.setAttribute("style", "background-color: blue;");
    }
}
