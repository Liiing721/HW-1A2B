const startBtn = document.querySelector("#start-game");
const resetBtn = document.querySelector("#reset-game");
const showAnsBtn = document.querySelector("#show-answer");
const guessBtn = document.querySelector("#guess-btn");
const guessInput = document.querySelector("#guessInput");
const history = document.querySelector("#game-history");
const panel = document.querySelector(".calculator-grid");


const end_Game_Modal = document.querySelector("#endGameModal");
const endGameModal = new bootstrap.Modal(end_Game_Modal); // 初始化 Modal
const modalRestartBtn = document.querySelector("#modalRestartBtn");

const toast = document.getElementById("game_msg_toast");
const toast1 = new bootstrap.Toast(toast, { delay: 3000 }); // 初始化 Toast>>並且只顯示最多三秒


let answer;
let gameStarted = false;
let guessCount = 0;




function randNumAns() {
  const rnd = [];
  while (rnd.length < 4) {
    const num = Math.floor(Math.random() * 10);
    if (!rnd.includes(num)) rnd.push(num);//不重複的才加進去
  }
  return rnd.join("");
}

// 比對幾A幾B
function checkAorB(guess, answer) {
  let A = 0; //用let是因為A和B會變動
  let B = 0; 

  for (let i = 0; i < 4; i++) {
    if (guess[i] === answer[i]) {
      A++;
    } else if (answer.includes(guess[i])) {
      B++;
    }
  }

  return `${A}A${B}B`;
}

// Toast 提示訊息
function showToast(title, message) {
  document.getElementById("toastTitle").textContent = title; //標題
  document.getElementById("toastBody").textContent = message; //內容
  toast1.show();
}

//開始
startBtn.addEventListener("click", () => {
  answer = randNumAns();
  gameStarted = true;
  guessCount = 0;

  
  startBtn.disabled = true;
  resetBtn.disabled = false;
  showAnsBtn.disabled = false;
  guessBtn.disabled = false;
  guessInput.disabled = false;

  //重置輸入欄跟歷史紀錄區塊
  guessInput.value = "";
  history.innerHTML = "";
 

  showToast("Game Start!"," 祝你幸運🍀" );

});

//重來
resetBtn.addEventListener("click", () => {
  // if (!gameStarted) { 
    
  //   showToast("⚠️ ⚠️ ⚠️ ", "要先按「開始遊戲」喔!!");
  //   return;
  // }

  gameStarted = false;
  answer = "";
  guessCount = 0;

  startBtn.disabled = false;
  resetBtn.disabled = true;
  showAnsBtn.disabled = true;
  guessBtn.disabled = true;
  guessInput.disabled = true;


  guessInput.value = "";
  history.innerHTML = "";


  showToast("Game Reset!","可以重新開始遊戲拉~" );
});

//猜
guessBtn.addEventListener("click", () => {
  if (!gameStarted) { 
    
    showToast("⚠️ ⚠️ ⚠️ ", "要先按「開始遊戲」喔!!");
    return;
  }

  const guess = guessInput.value.trim();
  if(guess =='' || isNaN(guess)){
    showToast("❌請檢查輸入是否為數字!!");
    guessInput.value = "";
    return;
  }
  if (guessInput.value.length > 4 || new Set(guess.split('')).size !== 4) { 
    showToast("❌請檢查輸入是否為4位不重複數字!!");
    guessInput.value = "";
    return;
  }

  if (guess.length !== 4) {
    showToast("❌請輸入4位數字!!");
    guessInput.value = "";
    return;
  }
  
  guessCount++;
  const resultText = checkAorB(guess, answer);

  //歷史紀錄>>猜的過程放這邊
  const showHistory = document.createElement("p"); 
  showHistory.textContent = `第 ${guessCount} 次：${guess} ► ${resultText}`;
  history.appendChild(showHistory); //加入到歷史紀錄區塊
  guessInput.value = "";//清空輸入欄

  // 檢查是否過關
  if (resultText === "4A0B") {
    gameStarted = false;
    guessInput.disabled = true;
    guessBtn.disabled = true;

  
    endGameModal.show(); // 顯示 Modal
    confetti({
      particleCount: 200,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#ff0a54","#ff477e","#ff7096","#ff85a1","#fbb1b1","#f9bec7"]
    });
  }
});

//偷看答案
showAnsBtn.addEventListener("click", () => {
  if (!gameStarted) { 
    
    showToast("⚠️ ⚠️ ⚠️ ", "要先按「開始遊戲」喔!!");
    return;
  }

  showToast("🙈 偷看答案", `答案是：${answer}`);
});


modalRestartBtn.addEventListener("click", () => {
  endGameModal.hide(); 
  resetBtn.click();
});

  //事件委派來處理數字鍵盤按鈕的click後的邏輯
  panel.addEventListener("click", function (e) {
    const numBtn = e.target;
    const numVal = numBtn.getAttribute("data-num");
    const action = numBtn.getAttribute("data-action");

    if (numVal !== null) {
      // 數字按鈕被點擊
      guessInput.value += numVal;
    } else if (action === "clear") {
      // 清除按鈕被點擊
      guessInput.value = "";
    }else if (action === "delete") {
      // 刪除按鈕被點擊
      guessInput.value = guessInput.value.slice(0, -1);
    }
  });




