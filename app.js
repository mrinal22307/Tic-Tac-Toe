let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let start = document.querySelector("#start-game");
let startContainer = document.querySelector(".start-container");
let buttonO = document.querySelector("#turnO");
let buttonX = document.querySelector("#turnX");
let score = document.querySelector("#score");

let turnO = true;
buttonO.style.backgroundColor = "red" ;

const winPatterns = [
    [0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6],[3,4,5],[6,7,8]
];

start.addEventListener("click" , () => {
    startContainer.classList.add("hide");
    resetBtn.disabled = false;
});

let count = 0;
boxes.forEach((box) => {
    box.addEventListener("click",() => {
        if(turnO){
            box.style.color = "#315CDB";
            box.innerText = "O";
            turnO = false;
            buttonO.style.backgroundColor = "" ;
            buttonX.style.backgroundColor = "red" ;
        }
        else{
            box.style.color = "#FF5B6E";
            box.innerText = "X";
            turnO = true;
            buttonO.style.backgroundColor = "red" ;
            buttonX.style.backgroundColor = "" ;
        }
        count++;
        box.disabled = true;
        let winnerFound = checkWinner();
        if(count===9 && !winnerFound){
            msg.innerText = "Draw" ;
            msgContainer.classList.remove("hide");
        }
        if(winnerFound){
            resetBtn.disabled = true;
        }
    });
});

const resetGame = () => {
    msgContainer.classList.add("hide");
    turnO = true;
    count = 0;
    buttonO.style.backgroundColor = "red" ;
    buttonX.style.backgroundColor = "" ;
    score.innerText = '0 : 0';
    scoreO = 0;
    scoreX = 0;
    resetBtn.disabled = false;
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
        box.style.backgroundColor = "#ffffc7"
    });
};

newGameBtn.addEventListener("click", resetGame);

resetBtn.addEventListener("click", resetGame);

const showWinner = (winner) => {
    msgContainer.style.backgroundColor = "#0B1020";
    msg.innerText = `Congratulations!! 

Winner : Player ${winner}
    Score  : Player O = ${scoreO}
             Player X = ${scoreX}`;
    
    msgContainer.classList.remove("hide");
    boxes.forEach((box) => {
        box.disabled = true;
    });
};

let scoreO = 0;
let scoreX = 0;

const checkWinner = () => {
    for(let pattern of winPatterns) {
        let pos1 = boxes[pattern[0]] ;
        let pos2 = boxes[pattern[1]] ;
        let pos3 = boxes[pattern[2]] ;
        let pos1Val = pos1.innerText;
        let pos2Val = pos2.innerText;
        let pos3Val = pos3.innerText;

        if(pos1Val!="" && pos2Val!="" && pos3Val!=""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                pos1.style.backgroundColor = "green";
                pos2.style.backgroundColor = "green";
                pos3.style.backgroundColor = "green";
                if(pos1Val=='O'){
                    scoreO++;
                    score.innerText = `${scoreO} : ${scoreX}`;
                }
                else{
                    scoreX++;
                    score.innerText = `${scoreO} : ${scoreX}`;
                }
                setTimeout(() => {
                    showWinner(pos1Val)
                } , 1000);
                return true;
            }
        }
    }
};


