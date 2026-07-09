const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let currentPlayer = "X";
let gameActive = true;

let board = ["","","","","","","","",""];

const winConditions = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

cells.forEach(cell=>{
    cell.addEventListener("click",cellClicked);
});

restartBtn.addEventListener("click",restartGame);

function cellClicked(){

const index=this.dataset.index;

if(board[index]!=="" || !gameActive){
    return;
}

board[index]=currentPlayer;
this.textContent=currentPlayer;

checkWinner();
}

function checkWinner(){

let winnerFound=false;

for(let condition of winConditions){

const a=condition[0];
const b=condition[1];
const c=condition[2];

if(board[a]==="" || board[b]==="" || board[c]==="")
continue;

if(board[a]===board[b] && board[b]===board[c]){

winnerFound=true;

cells[a].classList.add("winner");
cells[b].classList.add("winner");
cells[c].classList.add("winner");

break;
}

}

if(winnerFound){
statusText.textContent=`🎉 Player ${currentPlayer} Wins!`;
gameActive=false;
return;
}

if(!board.includes("")){
statusText.textContent="🤝 Match Draw!";
gameActive=false;
return;
}

currentPlayer=currentPlayer==="X"?"O":"X";
statusText.textContent=`Player ${currentPlayer}'s Turn`;

}

function restartGame(){

board=["","","","","","","","",""];

gameActive=true;
currentPlayer="X";

statusText.textContent="Player X's Turn";

cells.forEach(cell=>{
cell.textContent="";
cell.classList.remove("winner");
});

}