let boxes = document.querySelectorAll(".box");
let win = document.querySelector("#winner");
let reset = document.querySelector(".reset");
let start = document.querySelector(".start");
turn0 = true;
count = 0;
gameOver = false;

const winner = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function displayWinner(tictic1) {
  gameOver = true;
  win.innerHTML = `The winner is ${tictic1}`;
  disablebox();
}

const enablebox = () => {
  for (let box of boxes) {
    box.disabled = false;
  }
};

const disablebox = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

boxes.forEach((element) => {
  element.addEventListener("click", () => {
    if (turn0) {
      element.innerHTML = "X";
      turn0 = false;
    } else {
      element.innerHTML = "O";
      turn0 = true;
    }
    element.disabled = true;
    count++;
    iswinner();
    if (!gameOver && count == 9) {
      win.innerHTML = "Game is draw!";
    }
  });
});

const iswinner = () => {
  for (pattern of winner) {
    var tictic1 = boxes[pattern[0]].innerHTML;
    var tictic2 = boxes[pattern[1]].innerHTML;
    var tictic3 = boxes[pattern[2]].innerHTML;

    if (tictic1 != "" && tictic2 != "" && tictic3 != "") {
      if (tictic1 == tictic2 && tictic2 == tictic3) {
        console.log(tictic1);
        displayWinner(tictic1);
      }
    }
  }
};

function restartGame() {
  turn0 = true;
  count = 0;
  for (let box of boxes) {
    box.innerHTML = "";
  }
  enablebox();
  gameOver = true
  win.innerHTML = "";
}

reset.addEventListener("click", restartGame);

start.addEventListener("click", restartGame);
