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

  #id = Card.generateId();

  constructor(type, image, name, stats) {
    this.#type = type;
    this.#image = image;
    this.#name = name;

    //Check if stats number match the expected one
    if (stats.length == 3) {
      this.#stats = stats;
    }
  }

  get type() {
    return this.#type;
  }

  get image() {
    return this.#image;
  }

  get name() {
    return this.#name;
  }

  get HP() {
    return parseInt(this.#stats[0].split(':')[1]);
  }

  get attack() {
    return parseInt(this.#stats[1].split(':')[1]);
  }

  get speed() {
    return parseInt(this.#stats[2].split(':')[1]);
  }

  get HPText() {
    return this.#stats[0];
  }

  get attackText() {
    return this.#stats[1];
  }

  get speedText() {
    return this.#stats[2];
  }

  get id() {
    return this.#id;
  }

  set HP(newValue) {
    if (newValue < 0) {
      newValue = 0;
    }
    this.#stats[0] = `HP: ${newValue}`;
  }
  
  // Method to generate a unique identifier for each card
  static generateId() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }
}


// Select the game board
const gameBoard = document.getElementById('game');

// Create an SVG.js instance and specify the container element
const draw = SVG().addTo('#game').size(200, 300);

/**
 * This function create a card with SVG, given the necessary parameters.
 * @param {Number} x The x coordinate to place the card
 * @param {Number} y The y coordinate to place the card
 * @param {Card} card The card to draw
 * @returns The created cardGroup
 */
function drawCard(card, x, y) {

  // Create the card group
  const cardGroup = draw.group().addClass('card');


  // Create background gradient
  const gradient = draw.gradient('linear', function(stop) {
      stop.update(function(add) {
        add.stop(0, '#FFD700');
        add.stop(1, '#FFA500');
      });
    });

    let cardWidth = 100;
    let cardHeight = 150;

  // Create the card rectangle
  const cardRect = draw.rect(cardWidth, cardHeight);
  cardRect.fill(gradient);
  cardRect.stroke({color: 'black', width: 2});

  // Create the text for name and type of the card
  const cardType = draw.text(card.type).move(5, 2.5).font({family: 'cursive', size: 10, weight: 'bold'})
  const cardName = draw.text(card.name).move(5, 80).font({family: 'cursive', size: 13, weight: 'bold'})


  // Create the image for the card
  const cardImage = draw.image(card.image);
  let imageWidth = 80;
  let imageHeight = 100;
  // Compute x to center the image
  let imageX = cardWidth / 2 - imageWidth / 2;
  let imageY = -5;
  cardImage.move(imageX, imageY);
  cardImage.size(imageWidth, imageHeight);

  // Create the text content for the card statistics
  const hpText = draw.text(card.HPText).move(5, 100).font({ size: 8});
  const attackText = draw.text(card.attackText).move(5, 115).font({ size: 8});
  const speedText = draw.text(card.speedText).move(5, 130).font({ size: 8});


  // Add everything to the cardGroup
  cardGroup.add(cardRect);
  cardGroup.add(cardType);
  cardGroup.add(cardName);
  cardGroup.add(cardImage);
  cardGroup.add(hpText);
  cardGroup.add(attackText);
  cardGroup.add(speedText);


  if (x !== null && y !== null) {
    // Position the card elements based on the provided x and y coordinates
    cardRect.attr({x, y});
    cardType.attr({x: x + 5, y: y + 10});
    cardName.attr({x: x + 5, y: y + 90});
    cardImage.attr({ x: x + 8.5, y: y - 5 });
    hpText.attr({ x: x + 10, y: y + 110 });
    attackText.attr({ x: x + 10, y: y + 120 });
    speedText.attr({ x: x + 10, y: y + 130 });

  }

  cardGroup.data('cardId', card.id);

  // Add the card group to the SVG document
  draw.add(cardGroup);

  // Add event listeners to increase card size when cursor is over the element
  cardGroup.on('mouseenter', () => enlargeCard(cardGroup));
  cardGroup.on('mouseleave', () => reduceCard(cardGroup));

  //console.log(getCardById(cardGroup.data('cardId')).attackText);
  // Return the card group of the card
  return cardGroup;
}

 // Function to change the size of the card based on given factor
 function resizeCardByFactor(cardGroup, factor) {
  const currentWidth = cardGroup.width();
  const currentHeight = cardGroup.height();
  
  const newWidth = currentWidth * factor;
  const newHeight = currentHeight * factor;
  
  cardGroup.size(newWidth, newHeight);
}


// Function to graphically update a statistic value
function updateStatValue(statText, newValue) {
  statText.text(`${statText.text().split(':')[0]}: ${newValue}`);
}


// Function to populate the player area with cards
function populatePlayerArea(playerAreaId, cards) {
  const cardWidth = 100;
  const spacing = 10;

  let x = 10;
  let y = 0;

  const playerArea = SVG().addTo(`#${playerAreaId}`).size(1000, 250);

  for (let i = cards.length - 1; i >= 0; i--) {
    const cardGroup = drawCard(cards[i], x, y);
    playerArea.add(cardGroup);
    cardGroup.data('cardX', x);
    cardGroup.data('cardY', y);

    // Calculate the position for the next card
    x += cardWidth + spacing;

    //Add event listener to place card on board when clicked
    let boardAreaId;
    if (playerAreaId === 'player') {
      boardAreaId = 'player-board';

    } else {
      boardAreaId = 'other-player-board';
    }

    cardGroup.on('click', () => placeOnBoard(playerArea, boardAreaId, cardGroup));
    cardGroup.on('touch', () => placeOnBoard(playerArea, boardAreaId, cardGroup));
  }
  
}

// Function to get the card from the provided ID
function getCardById(cardId) {
  // Search in player1Cards
  for (const card of player1Cards) {
    if (card.id === cardId) {
      return card;
    }
  }
  
  // Search in player2Cards
  for (const card of player2Cards) {
    if (card.id === cardId) {
      return card;
    }
  }
  console.log("Invalid ID");
}

// Function to get the cardGroup from the provided ID
function getCardGroupById(cardId) {
  draw.findOne(`[data-card-id="${cardId}"]`);
}


// Function to place a card on the board
function placeOnBoard(playerArea, boardAreaId, cardGroup) {
  const boardArea = SVG(`#${boardAreaId}`);

  // Check if the board area already contains an SVG canvas
  const existingSvg = boardArea.get(0);

  if (existingSvg) {
    const existingCard = existingSvg.findOne('.card');

    // Check if the board already has a card
    if (existingCard) {
      existingCard.remove();
      playerArea.add(existingCard);
      resizeCardByFactor(existingCard, 0.5);
      existingCard.move(existingCard.data('cardX'), existingCard.data('cardY'));
    }
    existingSvg.add(cardGroup);

  } else {
    const newSvg = SVG().addTo(`#${boardAreaId}`).size(1000, 350);
    newSvg.add(cardGroup);
  }
  
  cardGroup.move(340, 0);
  resizeCardByFactor(cardGroup, 2);
}

// Function to enlarge the card when cursor is over
function enlargeCard(cardGroup) {

  resizeCardByFactor(cardGroup, 1.5);
  cardGroup.attr('class', 'enlarged');
}

// Function to resize the card to the original size
// when the cursor is somewhere else
function reduceCard(cardGroup) {

  resizeCardByFactor(cardGroup, 2/3);
  cardGroup.attr('class', 'card');
}


const player1Cards = [
  new Card('Hero', 'illustrations/archer-placeholder.jpg', 'Elite Archer', ['HP: 80', 'Attack: 50', 'Speed: 90']),
  new Card('Corruption', 'illustrations/Witch.png', 'Crazy Witch', ['HP: 90', 'Attack: 40', 'Speed: 60']),
  new Card('Nemesis', 'illustrations/doppelganger-placeholder.jpg', 'Shadow\nDoppelganger', ['HP: ?', 'Attack: ?', 'Speed: ?']),
  new Card('Ethereal', 'illustrations/Fairy.png', 'Mystical Fairy', ['HP: 100', 'Attack: 50', 'Speed: 70']),
  new Card('Hero', 'illustrations/Spells-master-placeholder.jpg', 'Spells Master', ['HP: 50', 'Attack: 60', 'Speed: 60']),
  new Card('Nemesis', 'illustrations/Thief-placeholder.jpg', 'Sneaky Thief', ['HP: 40', 'Attack: 70', 'Speed: 70']),
  new Card('Corruption', 'illustrations/dark-lord-placeholder.jpg', 'Dark Lord', ['HP: 150', 'Attack: 60', 'Speed: 50']),
  new Card('Ethereal', 'illustrations/Goddess-placeholder.jpeg', 'Crying Goddess', ['HP: 150', 'Attack: 60', 'Speed: 50'])
];

const player2Cards = [
  new Card('Nemesis', 'illustrations/doppelganger-placeholder.jpg', 'Shadow\nDoppelganger', ['HP: ?', 'Attack: ?', 'Speed: ?']),
  new Card('Hero', 'illustrations/archer-placeholder.jpg', 'Elite Archer', ['HP: 80', 'Attack: 50', 'Speed: 90']),
  new Card('Ethereal', 'illustrations/Goddess-placeholder.jpeg', 'Crying Goddess', ['HP: 150', 'Attack: 60', 'Speed: 50']),
  new Card('Ethereal', 'illustrations/Fairy.png', 'Mystical Fairy', ['HP: 100', 'Attack: 50', 'Speed: 70']),
  new Card('Hero', 'illustrations/Spells-master-placeholder.jpg', 'Spells Master', ['HP: 50', 'Attack: 60', 'Speed: 60']),
  new Card('Nemesis', 'illustrations/Thief-placeholder.jpg', 'Sneaky Thief', ['HP: 40', 'Attack: 70', 'Speed: 70']),
  new Card('Corruption', 'illustrations/Witch.png', 'Crazy Witch', ['HP: 90', 'Attack: 40', 'Speed: 60']),
  new Card('Corruption', 'illustrations/dark-lord-placeholder.jpg', 'Dark Lord', ['HP: 150', 'Attack: 60', 'Speed: 50']),
  
];

// Populate the player areas with cards
populatePlayerArea('player', player1Cards);
populatePlayerArea('other-player', player2Cards);