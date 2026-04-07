const rockBtn = document.querySelector('.rockBtn');
const paperBtn = document.querySelector('.paperBtn');
const scissorsBtn = document.querySelector('.scissorsBtn');
const result = document.querySelector('.result');


// Create function for computer's logic
let computerChoice;

function computerLogic(){
    // pick random choice
    const choice = Math.floor(Math.random() * 3)+ 1;
    if(choice === 1){
        computerChoice = 'rock';
    }else if(choice === 2){
        computerChoice = 'paper';
    }else{
        computerChoice = 'scissors'
    }
    console.log(computerChoice);
}

function gameResult(){
    rockBtn.addEventListener('click', () =>{
        computerLogic();
        if(computerChoice === 'scissors'){
            result.textContent = 'You win!';
            result.style.backgroundColor = 'lightGreen';
        }else if(computerChoice === 'rock'){
            result.style.backgroundColor = 'orange';
            result.textContent = 'It is a tie!';
        }else{
            result.style.backgroundColor = 'red';
            result.textContent = 'You lose :(';
        }
    });
    

    paperBtn.addEventListener('click', () =>{
        computerLogic();
        if(computerChoice === 'rock'){
            result.textContent = 'You win!';
            result.style.backgroundColor = 'lightGreen';
        }else if(computerChoice === 'paper'){
            result.style.backgroundColor = 'orange';
            result.textContent = 'It is a tie!';
        }else{
            result.style.backgroundColor = 'red';
            result.textContent = 'You lose :(';
        }
    }); 
        
    scissorsBtn.addEventListener('click', () =>{
        computerLogic();
        if(computerChoice === 'paper'){
            result.textContent = 'You win!';
            result.style.backgroundColor = 'lightGreen';
        }else if(computerChoice === 'scissors'){
            result.style.backgroundColor = 'orange';
            result.textContent = 'It is a tie!';
        }else{
            result.style.backgroundColor = 'red';
            result.textContent = 'You lose :(';
        }
    });
}

gameResult();