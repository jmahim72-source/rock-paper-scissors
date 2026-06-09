// console.log("hello, world!");
let humanscore = 0;
let computerscore = 0;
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
    (num2 == "ROCK" && num1 == "PAPER") ||
    (num2 == "PAPER" && num1 == "SCISSOR") ||
    (num2 == "SCISSOR" && num1 == "ROCK")
  ) {
    return true;
  }

  if (num1 == num2) {
  } else {
    return false;
  }
}

// function humanchoice() {
//    isHumanChoice = prompt("enter rock,papaer or scissor");

//   isHumanChoice = isHumanChoice.toUpperCase();

//   return isHumanChoice;
// }

function playground(choice) {
  // for (let i = 0; i < 5; i++) {
  result = gameLogic(choice, getCoputerChoice());

  if (result == true) {
    humanscore += 1;

    console.log("you have won this round");
  }

  if (result == false) {
    computerscore += 1;
    console.log("computer  have won this round");
  }

  console.log(
    humanscore + " is your score and " + computerscore + " is computer score",
  );

  const scorecard = document.querySelector(".scorecard");

  if(humanscore==5)
  {
    scorecard.textContent="you have won the game and the game is restarted";
    humanscore=0;
    computerscore=0;
  }
  if(computerscore==5){
    scorecard.textContent="Computer have won the game and the game is restarted";
    humanscore=0;
    computerscore=0;
  }
  else{
  scorecard.textContent = `yourScore=${humanscore}\n
  computerscore=${computerscore}`;
}
}

// if (humanscore > computerscore) {
//   console.log("you have won this game ");
// } else {
//   console.log("computer have thus game");
// }
//-------------------------------------------------------------------------------------------------------------------------------------------------
// const one=document.querySelector("/one");
// const two=document.querySelector("/two");
// const three=document.querySelector("/three");

// one.addEventListener('click',()=>playground("ROCK"));
// two.addEventListener('click',() => playground("PAPER",getCoputerChoice()));
// three.addEventListener('click',() => playground("SCISSOR",getCoputerChoice()));

// buttons.forEach((button)=>{
//   button.addEventListener('click', gameLogic("ROCK",getCoputerChoice()))
// })  THE BELOW IS THE SHORT FORM OF THIS CODE
const buttons = document.querySelectorAll(".buttons");

buttons.forEach((button) => {
  button.addEventListener("click", (e) => {
    let target = e.target;

    switch (target.id) {
      case "one":
        playground("ROCK");
        break;

      case "two":
        playground("PAPER");
        break;

      case "three":
        playground("SCISSOR");
        break;
    }
  });
});

// const scorecard = document.querySelector(".scorecard");
// scorecard.addEventListener("click", (e) => {
//   scorecard.textcontent = `yourScore=${humanscore}\n
//   computerscore=${computerscore}`;
// });
