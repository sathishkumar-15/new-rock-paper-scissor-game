let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const user = document.querySelector("#user-score");
const comp = document.querySelector("#comp-score");

const gencomputerchoice = () => {
  const options = ["rock", "paper", "scissors"];
  const index = Math.floor(Math.random() * 3);
  return options[index];
};

const drawGame = () => {
  console.log("Game draw");
  msg.innerHTML = "Game was a draw. Play again!";
  msg.style.backgroundColor = "#081b31";
};

const showWinner = (userwin, userchoice, compchoice) => {
  if (userwin) {
    userscore++;
    user.innerHTML = userscore;
    console.log("You Win!");
    msg.innerHTML = `You Win! ${userchoice} beats ${compchoice}`;
    msg.style.backgroundColor = "green";
  } else {
    compscore++;
    comp.innerHTML = compscore;
    console.log("You Lost!");
    msg.innerHTML = `You Lost! ${compchoice} beats ${userchoice}`;
    msg.style.backgroundColor = "red";
  }
};

const playGame = (userchoice) => {
  const compchoice = gencomputerchoice();
  console.log("User choice =", userchoice, ", Computer choice =", compchoice);

  if (userchoice === compchoice) {
    drawGame();
  } else {
    let userwin = true;
    if (userchoice === "rock") {
      userwin = compchoice === "paper" ? false : true;
    } else if (userchoice === "paper") {
      userwin = compchoice === "scissors" ? false : true;
    } else {
      userwin = compchoice === "rock" ? false : true;
    }
    showWinner(userwin, userchoice, compchoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    console.log("Choice was selected");
    const userchoice = choice.getAttribute("id"); // ✅ Use `choice` not `choices`
    console.log("Choice selected was", userchoice);
    playGame(userchoice);
  });
});

