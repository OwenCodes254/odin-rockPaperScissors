const input = document.getElementById('input');
const submitBtn = document.getElementById('submitBtn');
const result = document.querySelector('.result');
const totalScore = document.querySelector('.score');

// Create function for computer's logic
let computerChoice;

function computerLogic(){
    // pick random choice
    const choice = Math.floor(Math.random() * 3)+ 1;
    if(choice === 1){
        computerChoice = 'rock';
    }else if(choice === 2){
        computerChoice = 'paper';
    }else if(choice === 3){
        computerChoice = 'scissors'
    }
    console.log(computerChoice);
}

function gameResult(){
    const userplay = input.value.toLowerCase();
    if(userplay === ''){
        result.textContent = 'Please pick rock, paper or scissors'
    }
    else if(userplay === computerChoice){
        result.textContent = 'Tie!'
    }else if(
        (userplay === 'rock' && computerChoice === 'scissors') ||
        (userplay === 'paper' && computerChoice === 'rock') ||
        (userplay === 'scissors' && computerChoice === 'paper')
    ){
        result.textContent = 'You win!';
    }else{
        result.textContent = 'You lose!';
    }
}

submitBtn.addEventListener('click', computerLogic);

submitBtn.addEventListener('click', gameResult);
