/*-------------------------------- Constants --------------------------------*/
const numPadOne = document.querySelectorAll('.number')
const operatorElement = document.querySelectorAll('.operator')
const equalsElement = document.querySelector('#equals')
const displayElement = document.querySelector('.display')
// console.log(equalsElement)
/*-------------------------------- Variables --------------------------------*/
let sum = 0
let num1 = null
let num2 = null
let operatorValue = null
/*------------------------ Cached Element References ------------------------*/
const total = document.createElement('p')
/*----------------------------- Event Listeners -----------------------------*/

// operatorElement.addeventlistener('click', operator)
/*-------------------------------- Functions --------------------------------*/

for (oneNum of numPadOne) {
  oneNum.addEventListener('click', plusNum)

}
//
//
for (oneOp of operatorElement) {
  oneOp.addEventListener('click', operator)

}

//
//
function plusNum(event) {
  console.log(event.target.textContent)
// sum = number(num1) || number(num2)

}
//
//
function operator(event) {
  console.log(event.target.textContent)
 number(num1) + number(num2)

}
//
//
function equals(event) {
  console.log(event.target.textContent)

total.textContent=sum

equalsElement.addEventListener('click', equals)
equalsElement.appendChild(total)
}


