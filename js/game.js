// console.log("hello, world!");

function getCoputerChoice() {
  let number = Math.random();

  if (number < 1 / 3 && number >= 0) {
    return "ROCK";
  }
  if (number >= 1 / 3 && number < 2 / 3) {
    return "PAPER";
  } else {
    return "SCISSOR";
  }
}

function gameLogic(num1, num2) {
  if (
    (num2 == "ROCK" && num1 == "paper") ||
    (num2 == "PAPER" && num1 == "SCISSOR") ||
    (num2 == "SCISSOR" && num1 == "ROCK")
  ) {
  
    return true;
  }

  if (num1 == num2) {
  } else {
    false;
  }
}

function humanchoice(){
    isHumanChoice=prompt("enter rock,papaer or scissor");

    isHumanChoice=isHumanChoice.toUpperCase();

    return isHumanChoice;
}

// function playground(){


// }
  let humanscore=0;
 let computerscore=0;
// console.log(getCoputerChoice());
// let humanScore = 0;
// let computerScore = 0;

for (let i = 0; i < 5; i++) {
  result=gameLogic(humanchoice(),getCoputerChoice());

  if(result==true){
    humanscore+=1;
    
    console.log("you have won this round");

  }
  else{
    computerscore+=1;
    console.log("computer  have won this round");

  }

  console.log(humanscore+" is your score and "+computerscore+" is computer score");
  

}

if (humanscore>computerscore){
    console.log("you have won this game ")

}

else{
    console.log("computer have thus game")
}
