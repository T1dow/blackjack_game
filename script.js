let firstCard = getRandom();
let secondCard = getRandom();

let numArray = [firstCard, secondCard];

let cardEl = document.querySelector(".cards");
let sumEl = document.querySelector(".sum");
let messageEl = document.querySelector(".message");
let message = "";
let sume = firstCard + secondCard;
let isAlive = true;
let hasJackPot = false;
let user = {
  name: "Frank Tidow",
  currency: "Ghs",
  profit: 1500,
};

let userEl = document.querySelector('.username')
let profitEl = document.querySelector('.profit')

userEl.textContent = user.name;
profitEl.textContent = user.currency + " " + user.profit

function getRandom() {
  let randonNumber = Math.floor(Math.random() * 13) + 1;
  if (randonNumber === 10) {
    randonNumber = 10;
  } else if (randonNumber === 1) {
    randonNumber = 11;
  }
  return randonNumber;
}

function sum() {
  //  sume = numArray[0]+ numArray[1];
  cardEl.textContent = "";
  for (let i = 0; i < numArray.length; i++) {
    cardEl.textContent += numArray[i] + " ";
  }

  if (sume <= 20) {
    message = "You are still in the Game. please go ahead and pick a card.";
    isAlive = true;
  } else if (sume === 21) {
    message = "Congratulations! You have won the Jackpot";
    hasJackPot = true;
  } else {
    message = "You are out of the game.";
    isAlive = false;
  }

  sumEl.textContent = sume;
  messageEl.textContent = message;
}

function playGame() {
  sum();
}

function addNewCard() {
  let newCard = getRandom();
  if (hasJackPot === false && isAlive === true) {
    sume += newCard;

    numArray.push(newCard);
  } else {
    sum();
  }
  sum();
  // sumEl.textContent =sume;
  // cardEl.textContent += newCard + " "
}
