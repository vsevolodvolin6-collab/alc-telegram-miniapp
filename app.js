const tg = window.Telegram.WebApp;

tg.expand();

const scoreEl = document.getElementById("score");
const usernameEl = document.getElementById("username");
const clickBtn = document.getElementById("clickBtn");

const REWARD = 0.0025;

let score = parseFloat(localStorage.getItem("alc_balance")) || 0;

scoreEl.innerText = score.toFixed(4);

if(tg.initDataUnsafe.user){
    usernameEl.innerText = tg.initDataUnsafe.user.first_name;
}

clickBtn.addEventListener("click", ()=>{

    score += REWARD;

    scoreEl.innerText = score.toFixed(4);

    localStorage.setItem("alc_balance", score);

    if(tg.HapticFeedback){
        tg.HapticFeedback.impactOccurred("light");
    }
});