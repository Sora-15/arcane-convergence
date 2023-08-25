/**
    Web Atelier 2023
    Re-take Project
    Arcane Convergence

    JS with game logic

    Author: Massimo Abderhalden

*/

// Function to make two cards fight
function fight(cardGroup1, cardGroup2) {

    if (!cardGroup1 || !cardGroup2) return;

    let fcard;
    let scard;
    let fcardGroup;
    let scardGroup;
    const card1 = getCardById(cardGroup1.data('cardId'));
    const card2 = getCardById(cardGroup2.data('cardId'));
    const opponentCardId = SVG("#player-board").findOne(".card").data("cardId");
    const flippedCard =  SVG("#other-player").findOne(".card");



    // Decide which card is faster
    if (card1.speed > card2.speed) {
        fcard = card1;
        scard = card2;
        fcardGroup = cardGroup1;
        scardGroup = cardGroup2;
    
    } else {
        fcard = card2;
        scard = card1;
        fcardGroup = cardGroup2;
        scardGroup = cardGroup1;
    }

    const typeDamage = computeTypeDamage(card1.type, card2.type);
    // Faster card attacks the slowest
    let damage = Math.floor(fcard.attack * typeDamage);
    scard.HP = scard.HP - damage;
    updateStatValue(scard, 0);
    showDamage(damage);

    // Check if card has HP left
    if (scard.HP <= 0) {
        console.log("slowest card ID: " + scard.id);
        console.log("opponent card ID: " + opponentCardId);
        if (scard.id === opponentCardId && flippedCard) {
           flippedCard.remove();
        } 
        scardGroup.remove();

    } else {
        //Wait two seconds before the other attack
        setTimeout(function() {
            // Slower card attacks the fastest
            damage = Math.floor(scard.attack * typeDamage);
            fcard.HP = fcard.HP - damage;
            updateStatValue(fcard, 0);
            showDamage(damage);
            // Check if card has HP left
            if (fcard.HP <= 0) {
                console.log("fastest card ID: " + fcard.id);
                console.log("opponent card ID: " + opponentCardId);
                if (scard.id === opponentCardId && flippedCard) {
                    flippedCard.remove();
                }
                fcardGroup.remove();
            }
        }, 2000);    
    }
}

/**
 * Function to compute damage increase or reduction
 * based on the card types
 * @param {String} type1 The type of the first card
 * @param {String} type2 The type of the second card
 * @returns {Number} either 1, 0.5 or 2 
 */
function computeTypeDamage(type1, type2) {
    switch (type1) {

        case 'Ethereal':
            if (type2 === 'Corruption') {
                return 2;
            } else if (type2 === 'Hero') {
                 return 0.5;
            } else {
                return 1;
            }

        case 'Corruption':
            if (type2 === 'Ethereal') {
                return 2;
            } else if (type2 === 'Nemesis') {
                return 0.5;
           } else {
               return 1;
           }

        case 'Hero':
            if (type2 === 'Nemesis') {
                return 2;
            } else if (type2 === 'Ethereal') {
                return 0.5;
           } else {
               return 1;
           }

        case 'Nemesis':
            if (type2 === 'Hero') {
                return 2;
            } else if (type2 === 'Corruption') {
                return 0.5;
           } else {
               return 1;
           }

        default:
            console.log("Invalid types");
            return -1;
    } 
}

// Function to check if any of the players have no cards left
function checkGameOver() {
    let cardGroups1 = SVG('#player').find('.card');
    let cardGroups2 = SVG('#other-player').find('.card');
    const cardOnBoard1 = SVG('#player-board').find('.card');
    const cardOnBoard2 = SVG('#other-player-board').find('.card');
        
    // Add card on board to player cards
    if (cardOnBoard1[0]) {
        cardGroups1.push(cardOnBoard1[0]);
    }
    if (cardOnBoard2[0]) {
        cardGroups2.push(cardOnBoard2[0]);
    }


    if (cardGroups1.length === 0) {
        document.getElementById("winner").value = "player2";
        const form = document.getElementById("winnerForm");
        const submitButton = document.getElementById('win-submit');
        form.requestSubmit(submitButton);
        return true;

    } else if (cardGroups2.length === 0) {
        document.getElementById("winner").value = "player1";
        const form = document.getElementById("winnerForm");
        const submitButton = document.getElementById('win-submit');
        form.requestSubmit(submitButton);
        return true;
    }
    return false;
}


// Function to start a round of cards battle
function startRound() {
    const boardArea1 = SVG('#player-board');
    const boardArea2 = SVG('#other-player-board');

    if (!boardArea1 || !boardArea2) return;

    const cardGroup1 = boardArea1.findOne('.card');
    const cardGroup2 = boardArea2.findOne('.card');

    // Check that both cards are on the board
    if (!cardGroup1 || !cardGroup2) return;

    fight(cardGroup1, cardGroup2);
}

// Show graphically the damage of the cards
function showDamage(dmg) {
    const damage = document.getElementById('damage');
    damage.innerHTML = -dmg;
    damage.style.display = 'block';
    setTimeout(function() {
        damage.style.display = 'none';
    }, 1000);
}