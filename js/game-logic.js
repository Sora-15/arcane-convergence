/**
    Web Atelier 2023
    Re-take Project
    Arcane Convergence

    JS with game logic

    Author: Massimo Abderhalden

*/

// Function to make two cards fight
function fight(card1, card2) {
    let fcard;
    let scard;
    let fcardGroup;
    let scardGroup;
    const cardGroup1 = getCardGroupById(card1.id);
    const cardGroup2 = getCardGroupById(card2.id);


    if (!cardGroup1 || !cardGroup2) return;
    console.log("cardGroups found");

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

    // Faster card attacks the slowest
    scard.HP = scard.HP - fcard.attack;
    updateStatValue(scardGroup.HPText, scard.HP);

    // Check if card has HP left
    if (scard.HP <= 0) {
        scardGroup.remove();

    } else {
        // Slower card attacks the fastest
        fcard.HP = fcard.HP - scard.attack;
        updateStatValue(fcardGroup.HPText, fcard.HP);

        // Check if card has HP left
        if (fcard.HP <= 0) {
            fcardGroup.remove();
        }
    }
}

// Function to start a round of cards battle
function startRound() {
    const boardArea1 = SVG('#player-board');
    const boardArea2 = SVG('#other-player-board');

    const card1 = boardArea1.findOne('.card');
    const card2 = boardArea2.findOne('.card');

    // Check that both cards are on the board
    if (!card1 || !card2) return;

    fight(card1, card2);
}