const scoreDisplay = document.getElementById('scoreDisplay');
const gameContainer = document.getElementById('gameContainer');


const colors = ["red", "blue", "green", "yellow", "orange", "purple"];
let score = 0;

function createColorBox(color) {
    const box = document.createElement('div');
    box.classList.add('color-box');
    box.style.backgroundColor = color;
    box.addEventListener('click' , checkColor);
    gameContainer.appendChild(box);
    return box;
}

function checkColor(event) {
    let clickedBox = event.target;
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
 

     if (clickedBox.style.backgroundColor === randomColor) {
         score++;
         scoreDisplay.textContent = `Score: ${score}`;
         alert(`Wow! You matched the color 🥳`);
     } else {
         alert(`Oops! Computer chose ${randomColor}. Try again 😪`);
     }
 }

 // create boxes
 for (let i = 0; i < colors.length; i++) {
     createColorBox(colors[i]);
 }

