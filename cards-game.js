/**
    Web Atelier 2023
    Re-take Project
    Arcane Convergence

    JS with library SVG

    Author: Massimo Abderhalden

*/

class Card {

  //The elemental type of the card
  #type = '';

  //The image associated with the card
  #image = '';

  //The name of the card
  #name = '';

  //The statistics of the card
  #stats = ['HP: -1', 'Attack: -1', 'Speed: -1'];

  constructor(type, image, name, stats) {
    this.#type = type;
    this.#image = image;
    this.#name = name;

    //Check if stats number match the expected one
    if (stats.length == 3) {
      this.#stats = stats;
    }
  }

  get getType() {
    return this.#type;
  }

  get getImage() {
    return this.#image;
  }

  get getName() {
    return this.#name;
  }

  get getHP() {
    return this.#stats[0];
  }

  get getAttack() {
    return this.#stats[1];
  }

  get getSpeed() {
    return this.#stats[2];
  }

}


// Select the game board
const gameBoard = document.getElementById('game-board');

// Create an SVG.js instance and specify the container element
const draw = SVG().addTo('#game-board').size(200, 300);

/**
 * This function create a card with SVG, given the necessary parameters.
 * @param {Number} x The x coordinate to place the card
 * @param {Number} y The y coordinate to place the card
 * @param {Card} card The card to create
 * @returns {Card} The created card
 */
function createCard(x, y, card) {

  // Create the card group
  const cardGroup = draw.group().move(x, y);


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


  // Create the text for name and type of the card
  const cardType = draw.text(card.getType).move(10, 5).font({family: 'cursive', size: 20, weight: 'bold'})
  const cardName = draw.text(card.getName).move(10, 160).font({family: 'cursive', size: 26, weight: 'bold'})
  cardGroup.add(cardType);
  cardGroup.add(cardName);


  // Create the image for the card
  const cardImage = draw.image(card.getImage);
  cardImage.move(20, -10);
  cardImage.size(160, 200);
  cardGroup.add(cardImage);

  // Create the text content for the card statistics
  const hpText = draw.text(card.getHP).move(10, 200).font({ size: 16});
  const attackText = draw.text(card.getAttack).move(10, 230).font({ size: 16});
  const speedText = draw.text(card.getSpeed).move(10, 260).font({ size: 16 });
  cardGroup.add(hpText);
  cardGroup.add(attackText);
  cardGroup.add(speedText);

  // Position the card elements based on the provided x and y coordinates
  cardRect.attr({x, y});
  cardType.attr({x: x + 10, y: y + 20});
  cardName.attr({x: x + 10, y: y + 180});
  cardImage.attr({ x: x + 10, y: y - 10 });
  hpText.attr({ x: x + 20, y: y + 220 });
  attackText.attr({ x: x + 20, y: y + 240 });
  speedText.attr({ x: x + 20, y: y + 260 });

   // Update the SVG canvas size to fit the entire card
   const cardBox = cardGroup.bbox();
   const newWidth = cardBox.x2 + Math.abs(cardBox.x);
   const newHeight = cardBox.y2 + Math.abs(cardBox.y);
   draw.size(newWidth, newHeight);

  // Add the card group to the SVG document
  draw.add(cardGroup);

  // Return the card
  return { cardGroup, hpText, attackText, speedText };
}

// Variable to keep track of the current card being dragged
let currentCard = null;

// Function to handle drag start event
function startDrag(event) {
  event.preventDefault();

    // Set the current card being dragged based on the event target
    currentCard = deck.find((card) => card.cardGroup.node === event.target);

    // If the currentCard is not found in the deck, do nothing
    if (!currentCard) return;

    // Get the initial position of the card
    cardX = event.clientX || event.touches[0].clientX;
    cardY = event.clientY || event.touches[0].clientY;

    // Add event listeners for drag move and drag end events
    document.addEventListener('mousemove', doDrag);
    document.addEventListener('touchmove', doDrag);
    document.addEventListener('mouseup', endDrag);
    document.addEventListener('touchend', endDrag);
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
  currentCard.cardGroup.dmove(deltaX, deltaY);

  // Update the current position of the card
  cardX = newX;
  cardY = newY;

  // Update the SVG canvas size to fit the entire card
  const cardBox = currentCard.cardGroup.bbox();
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

// Function to graphically update a statistic value
function updateStatValue(statText, newValue) {
  statText.text(`${statText.text().split(':')[0]}: ${newValue}`);
}


const card1 = createCard(0, 0, new Card('Ethereal', 'illustrations/Fairy.png', 'Mystical Fairy', ['HP: 100', 'Attack: 50', 'Speed: 70']));

const card2 = createCard(250, 0, new Card('Ethereal', 'illustrations/Goddess-placeholder.jpeg', 'Crying Goddess', ['HP: 150', 'Attack: 60', 'Speed: 50']));

const card3 = createCard(500, 0, new Card('Hero', 'illustrations/archer-placeholder.jpg', 'Elite Archer', ['HP: 80', 'Attack: 50', 'Speed: 90']));

const card4 = createCard(750, 0, new Card('Hero', 'illustrations/Spells-master-placeholder.jpg', 'Spells Master', ['HP: 50', 'Attack: 60', 'Speed: 60']));

const card5 = createCard(0, 400, new Card('Nemesis', 'illustrations/Thief-placeholder.jpg', 'Sneaky Thief', ['HP: 40', 'Attack: 70', 'Speed: 70']));

const card6 = createCard(250, 400, new Card('Nemesis', 'illustrations/doppelganger-placeholder.jpg', 'Shadow\nDoppelganger', ['HP: ?', 'Attack: ?', 'Speed: ?']));

const card7 = createCard(500, 400, new Card('Corruption', 'illustrations/dark-lord-placeholder.jpg', 'Dark Lord', ['HP: 150', 'Attack: 60', 'Speed: 50']));

const card8 = createCard(750, 400, new Card('Corruption', 'illustrations/witch-placeholder.jpg', 'Crazy Witch', ['HP: 90', 'Attack: 40', 'Speed: 60']));

const deck = [card1, card2, card3, card4, card5, card6, card7 ,card8];

for (let i = 0; i < deck.length; i++) {
  deck[i].cardGroup.on('mousedown', startDrag);
  deck[i].cardGroup.on('touchstart', startDrag);
}