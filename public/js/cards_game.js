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

  //true if player1, false if player2
  #player1;

  constructor(type, image, name, stats, player1) {
    this.#type = type;
    this.#image = image;
    this.#name = name;
    this.#player1 = player1;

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

  get stats() {
    return this.#stats;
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

  get player1() {
    return this.#player1;
  }

  set HP(newValue) {
    if (newValue < 0) {
      newValue = 0;
    }
    this.#stats[0] = `HP: ${newValue}`;
  }

  set attack(newValue) {
    this.#stats[1] = `Attack: ${newValue}`;
  }

  set speed(newValue) {
    this.#stats[2] = `Speed: ${newValue}`;
  }

  set id(newId) {
    this.#id = newId;
  }
  
  // Method to generate a unique identifier for each card
  static generateId() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }
}


// Create an SVG.js instance and specify the container element
let draw;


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
  const cardType = draw.text(card.type).move(5, 2.5).font({family: 'cursive', size: 10, weight: 'bold'});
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
  const hpText = draw.text(card.HPText).font({ size: 8}).addClass('stat-text');
  const attackText = draw.text(card.attackText).font({ size: 8}).addClass('stat-text');
  const speedText = draw.text(card.speedText).font({ size: 8}).addClass('stat-text');


  // Add everything to the cardGroup
  cardGroup.add(cardRect);
  cardGroup.add(cardType);
  cardGroup.add(cardName);
  cardGroup.add(cardImage);
  cardGroup.add(hpText);
  cardGroup.add(attackText);
  cardGroup.add(speedText);

  // Position the card elements based on the provided x and y coordinates
  if (x !== null && y !== null) {

    let hpY = 110;
    let attackY = 120;
    let speedY = 130;
    if (card.name.includes("\n")) {
      hpY += 10;
      attackY += 10;
      speedY += 10;
    }
    cardRect.attr({x, y});
    cardType.attr({x: x + 5, y: y + 10});
    cardName.attr({x: x + 5, y: y + 90});
    cardImage.attr({ x: x + 8.5, y: y - 5 });
    hpText.attr({ x: x + 10, y: y + hpY });
    attackText.attr({ x: x + 10, y: y + attackY });
    speedText.attr({ x: x + 10, y: y + speedY });

  }

  // Add the card ID to the cardGroup
  cardGroup.data('cardId', card.id);

  // Add event listeners to increase card size when cursor is over the element
  cardGroup.on('mouseenter', () => enlargeCard(cardGroup));
  cardGroup.on('mouseleave', () => reduceCard(cardGroup));

  // Return the card group
  return cardGroup;
}

function drawFlippedCard(x, y) {
  // Create the card group
  const cardGroup = draw.group();

  let cardWidth = 100;
  let cardHeight = 138;

  // Create the card rectangle
  const cardRect = draw.rect(cardWidth, cardHeight);
  // Create the image for the card
  const cardImage = draw.image('/illustrations/cards-background.png');
  cardImage.size(cardWidth, cardHeight);

  cardGroup.add(cardRect);
  cardGroup.add(cardImage);

  if (x !== null && y !== null) {
    // Position the card elements based on the provided x and y coordinates
    cardRect.attr({x, y});
    cardImage.attr({x, y});
  }

  cardGroup.addClass("card");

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
function updateStatValue(card, statIndex, cardGroup) {
  console.log("updating stats");
  let actualCardGroup;
  if (!cardGroup) {
    actualCardGroup = getCardGroupById(card.id);
    
  } else {
    actualCardGroup = cardGroup;
  }

  const stats = actualCardGroup.find('.stat-text');
  
  if (statIndex >= 0 && statIndex < stats.length) {
    stats[statIndex].text(card.stats[statIndex]);
    console.log("stats updated");
  }

}

const eventListenersMap = new Map();

// Function to handle the 'placing on board' listener on click
function handleCardGroupClick(playerArea, boardAreaId, cardGroup) {
  const clickHandler = function() {
    placeOnBoard(playerArea, boardAreaId, cardGroup);
  };

  // Add the event listener on the card
  cardGroup.on('click', clickHandler);

  // Add the handler on the map
  if (!eventListenersMap.has(cardGroup)) {
    eventListenersMap.set(cardGroup, []);
  }

  eventListenersMap.get(cardGroup).push(clickHandler);
}


// Function to remove all the event listeners of a card
function removeAllEventListeners(cardGroup) {
  if (eventListenersMap.has(cardGroup)) {
      const eventHandlers = eventListenersMap.get(cardGroup);
      eventHandlers.forEach(handler => {
          cardGroup.off('click', handler);
      });
      eventListenersMap.delete(cardGroup);
  }
}


// Function to populate the player area with cards
function populatePlayerArea(cards) {
  const cardWidth = 100;
  const spacing = 10;

  let x = 10;
  let y = 0;

  const playerArea = SVG().addTo("#player").size(1000, 250);

  for (let i = cards.length - 1; i >= 0; i--) {
    const cardGroup = drawCard(cards[i], x, y);
    playerArea.add(cardGroup);
    cardGroup.data('cardX', x);
    cardGroup.data('cardY', y);

    // Calculate the position for the next card
    x += cardWidth + spacing;

    //Add event listener to place card on board when clicked
    const boardAreaId = 'player-board';

    handleCardGroupClick(playerArea, boardAreaId, cardGroup);
  }
  
}

function populateOpponentArea() {
  const cardWidth = 100;
  const spacing = 10;

  let x = 10;
  let y = 0;

  let playerArea = SVG("#other-player").get(0);
  if (!playerArea) {
    playerArea = SVG().addTo("#other-player").size(1000, 250);
  }
  const prevCardGroups = playerArea.find(".card"); 

  // Remove all flipped cards already present
  for (const card of prevCardGroups) {
    card.remove();
  }

  console.log("player2Cards: " + player2Cards.length);
  let cardsToDraw = player2Cards.length;
  const cardOnOpponentBoard = SVG('#other-player-board').findOne('.card');

  // If a card is on board, don't count it
  if (cardOnOpponentBoard) {
    console.log("removing card on board from count");
    cardsToDraw += -1;
  } 

  // Draw the right number of cards
  for (cardsToDraw; cardsToDraw > 0; cardsToDraw--) {
    const cardGroup = drawFlippedCard(x, y);
    playerArea.add(cardGroup);
    cardGroup.data('cardX', x);
    cardGroup.data('cardY', y);

    // Calculate the position for the next card
    x += cardWidth + spacing;
  }
}

// Function to get the card from the provided ID
function getCardById(cardId) {
  // Search in playerCards
  for (const card of player1Cards) {
    if (card.id === cardId) {
      return card;
    }
  }

  for (const card of player2Cards) {
    if (card.id === cardId) {
      return card;
    }
  }
  throw new Error("Invalid ID");
}

// Function to get the cardGroup from the provided ID
function getCardGroupById(cardId) {
  let cardGroups = SVG('#player').find('.card');
  const cardOnBoard1 = SVG('#player-board').find('.card');
  const cardOnBoard2  =SVG('#other-player-board').find('.card');
  
  // Add cards on board to the cards
  cardGroups.push(cardOnBoard1[0]);
  cardGroups.push(cardOnBoard2[0]);

  // Search for the ID in the cards
  for (let i = 0; i < cardGroups.length; i++) {

    if (cardGroups[i].data('cardId') === cardId) {
      return cardGroups[i];
    }
  }

  throw new Error("Invalid CardID");
}


// Function to place a card on the board
function placeOnBoard(playerArea, boardAreaId, cardGroup) {
  const boardArea = SVG(`#${boardAreaId}`);

  // Check if the board area already contains an SVG canvas
  const existingSvg = boardArea.get(0);

  if (existingSvg) {
    const existingCardGroup = existingSvg.findOne('.card');

    // Check if the board already has a card
    if (existingCardGroup) {
      existingCardGroup.remove();

      const cardX = existingCardGroup.data('cardX');
      const cardY = existingCardGroup.data('cardY');

      if (cardX != undefined && cardY != undefined) {
        playerArea.add(existingCardGroup);
        resizeCardByFactor(existingCardGroup, 0.5);
        existingCardGroup.move(cardX, cardY);
      }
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
}

// Function to resize the card to the original size
// when the cursor is somewhere else
function reduceCard(cardGroup) {

  resizeCardByFactor(cardGroup, 2/3);
  cardGroup.attr('class', 'card');
}

function addFightButtonListener() {
  fightButton = document.querySelector("#fight-button");
  fightButton.addEventListener('click', () => {
    const playerArea = SVG('#player');
  
    // Check if there is a card on the board
    if (!SVG('#player-board').findOne('.card')) return;
  
    fightButton.disabled = true;
  
    const cardGroups = playerArea.find(".card");
    if (!cardGroups) return;
  
    for (const cardGroup of cardGroups) {
      removeAllEventListeners(cardGroup);
    }
  
    const cardId = SVG('#player-board').findOne('.card').data('cardId');
    socket.emit('card.chosen', cardId);
  });

}



// Function to place a flipped card on the part of the opponent,
// to signal that he chose his card
function placeOpponentCard() {
  const flippedCard = SVG("#other-player").findOne(".card");

  if (!flippedCard) return;
  const playerArea = SVG("#other-player");
  const boardAreaId = 'other-player-board';

  placeOnBoard(playerArea, boardAreaId, flippedCard);
}

function doppelgangerAbility(myCard, opponentCard, opponentCardGroup) {

  // Check if both cards are Shadow Doppelganger
  if (opponentCard.name === 'Shadow\nDoppelganger' 
    && myCard.name === opponentCard.name) {

      // Copy the stronger attack
      if (opponentCard.attack > myCard.attack) {
        myCard.attack = opponentCard.attack;
        updateStatValue(myCard, 1);

      } else {
        console.log("I am stronger");
        opponentCard.attack = myCard.attack;
        updateStatValue(opponentCard, 1, opponentCardGroup);

      }
  } else {

    // Check if either one of the cards is Shadow Doppelganger
    if (opponentCard.name === 'Shadow\nDoppelganger') {
      console.log("opponent has doppelganger");
      opponentCard.attack = myCard.attack;
      updateStatValue(opponentCard, 1, opponentCardGroup);
    }
  
    if (myCard.name === 'Shadow\nDoppelganger') {
      console.log("my card is doppelganger");
      myCard.attack = opponentCard.attack;
      updateStatValue(myCard, 1);
    }
  }
}

function delay(ms) {
  return new Promise((resolve) => {
      setTimeout(resolve, ms);
  });
}

async function spellsMasterAbility(myCard, opponentCard) {
  // Check if both cards still on board
  const myCardGroup = SVG('#player-board').findOne('.card');
  const opponentCardGroup = SVG('#other-player-board').findOne('.card');
  if (!myCardGroup || !opponentCardGroup) return;

  if (opponentCard.name === 'Spells Master' 
    && opponentCard.name === myCard.name) {

      const heal = Math.floor((myCard.HP + opponentCard.HP) / 8);

      await delay(1000);

      opponentCard.HP = opponentCard.HP + heal;
      updateStatValue(opponentCard, 0, opponentCardGroup);
      await showDamage(-heal);
      console.log("opponent heal");

      await delay(1000);

      myCard.HP = myCard.HP + heal;
      updateStatValue(myCard, 0, myCardGroup);
      await showDamage(-heal);
      console.log("my heal");

  } else {

    if (opponentCard.name === 'Spells Master') {
      await delay(1000);
      const heal = Math.floor(myCard.HP / 4);
      opponentCard.HP = opponentCard.HP + heal;
      updateStatValue(opponentCard, 0, opponentCardGroup);
      await showDamage(-heal);
      console.log("opponent heal");
    }
  
    if (myCard.name === 'Spells Master') {
      await delay(1000);
      const heal = Math.floor(opponentCard.HP / 4);
      myCard.HP = myCard.HP + heal;
      updateStatValue(myCard, 0, myCardGroup);
      await showDamage(-heal);
      console.log(" heal");
    }
  }
}

const defaultPlayer1Cards = [
  new Card('Hero', '/illustrations/Archer.png', 'Elite Archer', ['HP: 240', 'Attack: 90', 'Speed: 90'], true),
  new Card('Corruption', '/illustrations/Witch.png', 'Crazy Witch', ['HP: 300', 'Attack: 100', 'Speed: 110'], true),
  new Card('Nemesis', '/illustrations/Doppelganger.png', 'Shadow\nDoppelganger', ['HP: 200', 'Attack: 100', 'Speed: 100'], true),
  new Card('Ethereal', '/illustrations/Fairy.png', 'Mystical Fairy', ['HP: 1000', 'Attack: 1000', 'Speed: 1000'], true),
  new Card('Hero', '/illustrations/Spells-master.png', 'Spells Master', ['HP: 300', 'Attack: 75', 'Speed: 75'], true),
  new Card('Nemesis', '/illustrations/Thief.png', 'Sneaky Thief', ['HP: 160', 'Attack: 90', 'Speed: 130'], true),
  new Card('Corruption', '/illustrations/Dark-Lord.png', 'Dark Lord', ['HP: 360', 'Attack: 130', 'Speed: 50'], true),
  new Card('Ethereal', '/illustrations/Goddess-placeholder.jpeg', 'Crying Goddess', ['HP: 400', 'Attack: 100', 'Speed: 60'], true)
];

const defaultPlayer2Cards = [
  new Card('Hero', '/illustrations/Archer.png', 'Elite Archer', ['HP: 240', 'Attack: 90', 'Speed: 90'], false),
  new Card('Corruption', '/illustrations/Witch.png', 'Crazy Witch', ['HP: 300', 'Attack: 100', 'Speed: 110'], false),
  new Card('Nemesis', '/illustrations/Doppelganger.png', 'Shadow\nDoppelganger', ['HP: 200', 'Attack: 100', 'Speed: 100'], false),
  new Card('Ethereal', '/illustrations/Fairy.png', 'Mystical Fairy', ['HP: 1000', 'Attack: 1000', 'Speed: 1000'], false),
  new Card('Hero', '/illustrations/Spells-master.png', 'Spells Master', ['HP: 300', 'Attack: 75', 'Speed: 75'], false),
  new Card('Nemesis', '/illustrations/Thief.png', 'Sneaky Thief', ['HP: 160', 'Attack: 90', 'Speed: 130'], false),
  new Card('Corruption', '/illustrations/Dark-Lord.png', 'Dark Lord', ['HP: 360', 'Attack: 130', 'Speed: 50'], false),
  new Card('Ethereal', '/illustrations/Goddess-placeholder.jpeg', 'Crying Goddess', ['HP: 400', 'Attack: 100', 'Speed: 60'], false)
];

let player1Cards = [
  new Card('Hero', '/illustrations/Archer.png', 'Elite Archer', ['HP: 240', 'Attack: 90', 'Speed: 90'], true),
  new Card('Corruption', '/illustrations/Witch.png', 'Crazy Witch', ['HP: 300', 'Attack: 100', 'Speed: 110'], true),
  new Card('Nemesis', '/illustrations/Doppelganger.png', 'Shadow\nDoppelganger', ['HP: 200', 'Attack: 100', 'Speed: 100'], true),
  new Card('Ethereal', '/illustrations/Fairy.png', 'Mystical Fairy', ['HP: 1000', 'Attack: 1000', 'Speed: 1000'], true),
  new Card('Hero', '/illustrations/Spells-master.png', 'Spells Master', ['HP: 300', 'Attack: 75', 'Speed: 75'], true),
  new Card('Nemesis', '/illustrations/Thief.png', 'Sneaky Thief', ['HP: 160', 'Attack: 90', 'Speed: 130'], true),
  new Card('Corruption', '/illustrations/Dark-Lord.png', 'Dark Lord', ['HP: 360', 'Attack: 130', 'Speed: 50'], true),
  new Card('Ethereal', '/illustrations/Goddess-placeholder.jpeg', 'Crying Goddess', ['HP: 400', 'Attack: 100', 'Speed: 60'], true)
];

// The ID of the opponent cards will be changed dynamically
let player2Cards = [
  new Card('Hero', '/illustrations/Archer.png', 'Elite Archer', ['HP: 240', 'Attack: 90', 'Speed: 90'], false),
  new Card('Corruption', '/illustrations/Witch.png', 'Crazy Witch', ['HP: 300', 'Attack: 100', 'Speed: 110'], false),
  new Card('Nemesis', '/illustrations/Doppelganger.png', 'Shadow\nDoppelganger', ['HP: 200', 'Attack: 100', 'Speed: 100'], false),
  new Card('Ethereal', '/illustrations/Fairy.png', 'Mystical Fairy', ['HP: 1000', 'Attack: 1000', 'Speed: 1000'], false),
  new Card('Hero', '/illustrations/Spells-master.png', 'Spells Master', ['HP: 300', 'Attack: 75', 'Speed: 75'], false),
  new Card('Nemesis', '/illustrations/Thief.png', 'Sneaky Thief', ['HP: 160', 'Attack: 90', 'Speed: 130'], false),
  new Card('Corruption', '/illustrations/Dark-Lord.png', 'Dark Lord', ['HP: 360', 'Attack: 130', 'Speed: 50'], false),
  new Card('Ethereal', '/illustrations/Goddess-placeholder.jpeg', 'Crying Goddess', ['HP: 400', 'Attack: 100', 'Speed: 60'], false)
];


socket.on('request.cards', () => {
  console.log("request.cards called");
  let cardsId = [];
  for (const card of player1Cards) {
    cardsId.push(card.id);
  }
  if (!cardsId) throw new Error("Player cards requested not found");
  
  socket.emit('send.cards', cardsId);
});


socket.on('receive.cards', cardsId => {
  if (cardsId.length != player2Cards.length) {
    throw new Error("Cards number doesn't match");
  }

  for (let i = 0; i < cardsId.length; i++) {
    player2Cards[i].id = cardsId[i];
  }
});

socket.on('opponent.ready', () => {
  placeOpponentCard();
})

socket.on('showdown', cardId => {
  let  boardArea = SVG("#other-player-board").get(0);
  if (!boardArea) {
    boardArea = SVG().addTo("#other-player-board").size(1000, 350);
  }

  // Remove the flipped card if present
  const flippedCard = boardArea.findOne(".card");
  if (flippedCard) {
    flippedCard.remove();
  }

  const opponentCard = getCardById(cardId);
  const myCardGroup = SVG("#player-board").findOne('.card');

  if (!myCardGroup) {
    throw new Error("player card on the board not found");
  }

  const myCard = getCardById(myCardGroup.data("cardId"));

   //Draw the card on the opponent board
   const opponentCardGroup = drawCard(opponentCard, 340, 0);
   const opponentArea = SVG("#other-player").get(0); 
   placeOnBoard(opponentArea, "other-player-board", opponentCardGroup);


  // Shadow Doppelganger ability
  doppelgangerAbility(myCard, opponentCard, opponentCardGroup);


  
    startRound().then(() => {
      checkGameOver();

      // Spells Master ability
      spellsMasterAbility(myCard, opponentCard);

      //Repopulate opponent deck with the right #cards
      populateOpponentArea();

      // Fight button can be used again for next round
      document.querySelector("#fight-button").disabled = false;
      const playerArea = SVG("#player").get(0);
      const playerCards = playerArea.find(".card");

      for (const card of playerCards) {
        handleCardGroupClick(playerArea, "player-board", card);
      }
  });
});

socket.on('reset.cards', () => {
  console.log("resetting cards:");

  for (let i = 0; i < defaultPlayer1Cards.length; i++) {
    player1Cards[i].HP = defaultPlayer1Cards[i].HP;
  }

  for (let i = 0; i < defaultPlayer2Cards.length; i++) {
    player2Cards[i] = defaultPlayer2Cards[i];
  }

});