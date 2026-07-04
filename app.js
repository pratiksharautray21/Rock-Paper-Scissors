let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector( "#msg");

const userScorepara = document.querySelector("#userscore");
const compScorepara = document.querySelector("#compscore");

const genComputerChoice = () =>{
    const options = ["rock", "paper","scissors"];
 const randIdx = Math.floor (Math.random() *3);
 return options[randIdx];
};
const drawGame = () =>{
    console.log("game was draw.");
    msg.innerText = "Game was Draw.Play again";
    msg.style.backgroundColor = "blue";
   
};

const showWinner = (userWin , userChoice, compChoice)=>{
 if (userWin) {
    userScore++;
    userScorepara.innerText= userScore;
    console.log("you win !");
    msg.innerText = `you win ! ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
 }else{
   compScore++;
   compScorepara.innerText= compScore;
    console.log("you lose ");
    msg.innerText = `you lose! ${userChoice} beats your ${compChoice}`;
    msg.style.backgroundColor="red";
   }

}

const playGame = (userChoice) => {
    console.log("user choice =", userChoice);

    // Generate computer choice
    const compChoice = genComputerChoice();
   console.log("comp choice =", compChoice);
//    console.log(userChoice === compChoice);
 if (userChoice === compChoice){
    drawGame();   
 }else{
    let userWin ;
    if(userChoice === "rock"){
       userWin =compChoice === "paper"? false:true;
    }else if(userChoice === "paper"){
     userWin =compChoice === "scissors"? false:true;
    }else {
      userWin = compChoice ==="rock"? false: true;
    }
    showWinner(userWin , userChoice, compChoice);
    
 }
};

// const playGame =  (userChoice)=>{
//      console.log(" user choice =",userChoice);
//  const genComputerChoice = genComputerChoice();
// console.log(" comp choice =", compChoice);
     //Generate computer choice
    // const genComputerChoice = genComputerChoice();
    //     console.log(" comp choice =",compChoice);



choices.forEach((choice) =>{
    // console.log(choice);
   choice.addEventListener("click", () =>{
        const userChoice = choice.getAttribute("id");
        //  console.log("choice was clicked ", userChoice);
         playGame(userChoice);

   });
});

