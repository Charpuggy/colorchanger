const colors = ["red", "blue", "green", "yellow", "purple", "orange", "pink", "cyan", "magenta", "lime"];

const button = document.getElementById("btn");

function randomize(){
    const randomNumber = getRandomNumber();
    document.body.style.backgroundColor = colors[randomNumber];
    document.getElementById("currentColor").innerHTML = colors[randomNumber];
}
function getRandomNumber(){
    return Math.floor(Math.random() * colors.length);
}
