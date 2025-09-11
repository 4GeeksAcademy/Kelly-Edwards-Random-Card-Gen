import "bootstrap";
import "./style.css";

import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  
const number = document.getElementById("number");
const topSuit = document.getElementById("top-left")
const bottomSuit = document.getElementById("bottom-right")
const values = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"];
const suits = [{label: "♦", color: "red" }, {label: "♥", color: "red"}, {label: "♠", color: "black"}, {label: "♣", color: "black"}]
function getRandomItem(array) {
   const randomIndex = Math.floor(Math.random() * array.length)
   return array[randomIndex]
};
const chosenValue = getRandomItem(values)
const chosenSuit = getRandomItem(suits)
number.textContent = chosenValue
topSuit.textContent = chosenSuit.label
topSuit.style.color = chosenSuit.color
bottomSuit.textContent = chosenSuit.label
bottomSuit.style.color = chosenSuit.color
};