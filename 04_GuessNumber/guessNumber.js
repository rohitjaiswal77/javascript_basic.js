const randomNumber = parseInt(Math.random() * 100 + 1) // this used to generate a random number between 1 and 100 ( 100 used for final number range and 1 used for not zero value)

console.log(`this${randomNumber}`)

const inputvalue = document.querySelector('.guessField')
const sumbit = document.querySelector('.guessSubmit')
const privous = document.querySelector('.guesses')
const remaining = document.querySelector('.lastResult')
const lowOrHi = document.querySelector('.lowOrHi')   // fixed: querySelector + dot

let numguess = 1
let Playgame = true

if (Playgame) {
    sumbit.addEventListener('click', function (e) { //submit click button 
        e.preventDefault()
        const guess = parseInt(inputvalue.value) //store value
        validateCheck(guess) // this used to tranfer value into another loop
    })
}

function validateCheck(guess) {
    if (isNaN(guess)) { // there Nan is used for not a number check
        alert('please enter a valid number')
    } else if (guess > 100) {
        alert('please enter a number less than or equal to 100')
    } else if (guess < 1) {
        alert('please enter a number greater than 0')
    } else if (numguess === 10) {
        // last allowed guess
        lowOrHi.innerHTML = `<h2>Game over! The number was ${randomNumber}</h2>`
        endGame()
    } else {
        if (guess === randomNumber) {
            lowOrHi.innerHTML = `<h2>You won the game!</h2>`
            endGame()
        } else if (guess > randomNumber) {
            lowOrHi.innerHTML = `<h2>Guess is too high</h2>`
            displayGuess(guess)
        } else {
            lowOrHi.innerHTML = `<h2>Guess is too low</h2>`
            displayGuess(guess)
        }
    }
}

function displayGuess(guess) {
    inputvalue.value = '' // blank used for when you submit the value it will clear the input field
    privous.innerHTML += `${guess}, ` // this used to display the previous guess
    numguess++
    remaining.innerHTML = `${11 - numguess}`
}

function endGame() { // after the game is over this function will disable the input field and submit button
    inputvalue.value = ''
    inputvalue.disabled = true
    sumbit.disabled = true
    Playgame = false
}