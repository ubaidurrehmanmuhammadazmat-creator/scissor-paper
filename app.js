let userscore = 0;
let computerscore = 0;

const choices = document.querySelectorAll('.choice');
const msg = document.querySelector("#msg")

const userscorepara = document.querySelector("#player-score");
const compscorepara = document.querySelector("#computer-score");
const gencompChoice = () => {
    const options = ["rock", "scissors", "paper"];
    const randomNum = Math.floor(Math.random() * 3);
    return options[randomNum];
}

const drawGame = () => {
    console.log("It's a draw!");
    msg.innerText="Game was draw, Play again"
}

const showWinner = (userWin) => {
    if (userWin) {
        userscore++;
        userscorepara.innerText = userscore;
        console.log("you win");
        msg.innerText="You win"
        msg.style.backgroundColor="green";
    } else {
        computerscore++;
        compscorepara.innerText = computerscore;
        console.log("you lose");
        msg.innerText="you lose"
        msg.style.backgroundColor="red";
    }
}

const playgame = (userChoice) => {
    console.log("userChoice", userChoice);

    const compChoice = gencompChoice();
    console.log("compChoice", compChoice);

    if (userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;

        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;

        } else if (userChoice === "paper") {
            userWin = compChoice === "scissor" ? false : true;

        } else {
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin);
    }
}

choices.forEach((choice) => {
    console.log(choice);

    choice.addEventListener('click', () => {
        const userChoice = choice.id;
        playgame(userChoice);
    });
});