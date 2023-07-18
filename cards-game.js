/**
    Web Atelier 2023
    Re-take Project
    Arcane Convergence

    JS with library SVG

    Author: Massimo Abderhalden

*/

// Select the game board
const gameBoard = document.getElementById('game-board');

// Create an SVG.js instance and specify the container element
const draw = SVG().addTo('#game-board').size(200, 300);

// Create the card group
const cardGroup = draw.group();


// Create background gradient
const gradient = draw.gradient('linear', function(stop) {
    stop.update(function(add) {
      add.stop(0, '#FFD700');
      add.stop(1, '#FFA500');
    });
  });

// Create the card rectangle
const cardRect = draw.rect(200, 300);
cardRect.fill(gradient);
cardRect.stroke({color: 'black', width: 4});
cardGroup.add(cardRect);

// Track the current position of the card
let cardX = 0;
let cardY = 0;

// Add event listeners for dragging
document.addEventListener('mousedown', startDrag);
document.addEventListener('touchstart', startDrag);

// Function to handle drag start event
function startDrag(event) {

  // Ensure that dragging starts only when card is clicked
  if (event.target === cardRect.node) {

    event.preventDefault();

    // Get the initial position of the card
    cardX = event.clientX || event.touches[0].clientX;
    cardY = event.clientY || event.touches[0].clientY;

    // Add event listeners for drag move and drag end events
    document.addEventListener('mousemove', doDrag);
    document.addEventListener('touchmove', doDrag);
    document.addEventListener('mouseup', endDrag);
    document.addEventListener('touchend', endDrag);
  }
}

// Function to handle drag move event
function doDrag(event) {
  event.preventDefault();

  // Calculate the distance moved by the mouse or touch
  const newX = event.clientX || event.touches[0].clientX;
  const newY = event.clientY || event.touches[0].clientY;
  const deltaX = newX - cardX;
  const deltaY = newY - cardY;

  // Update the card position
  cardGroup.dmove(deltaX, deltaY);

  // Update the current position of the card
  cardX = newX;
  cardY = newY;

  // Update the SVG canvas size to fit the entire card
  const cardBox = cardGroup.bbox();
  const newWidth = cardBox.x2 + Math.abs(cardBox.x);
  const newHeight = cardBox.y2 + Math.abs(cardBox.y);
  draw.size(newWidth, newHeight);

}

// Function to handle drag end event
function endDrag() {
  // Remove the event listeners for drag move and drag end events
  document.removeEventListener('mousemove', doDrag);
  document.removeEventListener('touchmove', doDrag);
  document.removeEventListener('mouseup', endDrag);
  document.removeEventListener('touchend', endDrag);
}



// Create the text for name and type of the card
const cardType = draw.text('Ethereal').move(10, 5).font({family: 'cursive', size: 20, weight: 'bold'})
const cardName = draw.text('Mystical Fairy').move(10, 160).font({family: 'cursive', size: 26, weight: 'bold'})
cardGroup.add(cardType);
cardGroup.add(cardName);



// Create the image for the card
const cardImage = draw.image('illustrations/Fairy.png');
cardImage.move(20, -10);
cardImage.size(160, 200);
cardGroup.add(cardImage);

// Create the text content for the card statistics
const hpText = draw.text('HP: 100').move(10, 200).font({ size: 16});
const attackText = draw.text('Attack: 50').move(10, 230).font({ size: 16});
const speedText = draw.text('Speed: 80').move(10, 260).font({ size: 16 });
cardGroup.add(hpText);
cardGroup.add(attackText);
cardGroup.add(speedText);

// Function to update a statistic value
function updateStatValue(statText, newValue) {
  statText.text(`${statText.text().split(':')[0]}: ${newValue}`);
}


