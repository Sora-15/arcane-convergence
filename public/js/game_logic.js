/**
    Web Atelier 2023
    Re-take Project
    Arcane Convergence

    JS with game logic

    Author: Massimo Abderhalden

*/

// Function to make two cards fight
function fight(cardGroup1, cardGroup2) {

    return new Promise((resolve) => {
        if (!cardGroup1 || !cardGroup2) return;

        let fcard;
        let scard;
        let fcardGroup;
        let scardGroup;
        const card1 = getCardById(cardGroup1.data('cardId'));
        const card2 = getCardById(cardGroup2.data('cardId'));



        // Decide which card is faster
        if (card1.speed >= card2.speed) {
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
        showDamage(damage).then(() => {
            console.log("fist damage");
            // Check if card has HP left
            if (scard.HP <= 0) { 
                scardGroup.remove();

                // If opponent card, update player2Cards
                if (!scard.player1) {
                    player2Cards = player2Cards.filter(card => {
                        return card.id != scard.id
                    });

                    //Repopulate opponent deck with the right #cards
                    populateOpponentArea(player2Cards.length);
                }
                resolve();
            } else {
                //Wait two seconds before the other attack
                setTimeout(function() {
                    // Slower card attacks the fastest
                    damage = Math.floor(scard.attack * typeDamage);
                    fcard.HP = fcard.HP - damage;
                    updateStatValue(fcard, 0);
                    showDamage(damage).then(() => {
                        console.log("second damage");
                        // Check if card has HP left
                        if (fcard.HP <= 0) {
                            fcardGroup.remove();

                            // If opponent card, update player2Cards
                            if (!fcard.player1) {
                                player2Cards = player2Cards.filter(card => {
                                    return card.id != fcard.id
                                });
                                //Repopulate opponent deck with the right #cards
                                populateOpponentArea(player2Cards.length);
                            }
                        }
                        resolve();
                    }); 
                }, 2000);    
            }
        });
    }); 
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
            throw new Error("Invalid types");
    } 
}

// Function to check if the player have no cards left
function checkGameOver() {
    const cardGroups = SVG('#player').find('.card');
    const cardOnBoard = SVG('#player-board').find('.card');

    if (cardGroups.length === 0 && cardOnBoard.length === 0) {
        document.getElementById("winner").value = "player2";
        const form = document.getElementById("winnerForm");
        form.dispatchEvent(new Event("submit"));
        socket.emit('match.over');
        return true;
    }

    return false;
}


// Function to start a round of cards battle
function startRound() {
    return new Promise((resolve) => {

    
        const boardArea1 = SVG('#player-board');
        const boardArea2 = SVG('#other-player-board');

        if (!boardArea1 || !boardArea2) return;

        const cardGroup1 = boardArea1.findOne('.card');
        const cardGroup2 = boardArea2.findOne('.card');

        // Check that both cards are on the board
        if (!cardGroup1 || !cardGroup2) return;

        // Avoid differences from players perspectives
        if (player1) {
            fight(cardGroup1, cardGroup2).then(() => {
                resolve();
            })
        } else {
            fight(cardGroup2, cardGroup1).then(() => {
                resolve();
            });
        }
    });
}

/**
 * Show graphically the damage of the cards.
 * @param {Number} dmg damage received. 
 * if dmg value is negative, it is a healing. 
 */
function showDamage(dmg) {
    return new Promise((resolve) => {
        const damage = document.getElementById('damage');
        damage.innerHTML = -dmg;

        if (dmg < 0) {
            damage.style.color = 'green';
        } else {
            damage.style.color = 'red';
        }
        damage.style.display = 'block';

        setTimeout(function() {
            damage.style.display = 'none';
            resolve();
        }, 1000);
    });
}