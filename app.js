// const { use } = require("react");

// const { use } = require("react");

console.log("JS Connected");
let gameSeq=[];
let userSeq=[];
let buttons=["yellow", "red", "purple", "green"];

let started = false;
let level = 0;
let h2 = document.querySelector("h2");

document.addEventListener("keypress", function(){
    if(started==false){
        console.log("game started");
        started = true;

        levelUp();
    }
})

function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    }, 250);
}

function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * 3);
    let randColor = buttons[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    btnflash(randBtn);
}
function checkAns(){
    let idx = userSeq.length-1;
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp, 1000);
        }

    }else{
        document.body.classList.add("redi");
        setTimeout(()=>{
            document.body.classList.remove("redi")
        }, 75);
        h2.innerHTML = `Game Over! Your score was <b> ${level} </b> <br>Press any key to start.`;
        reset();
    }
}

function btnPress(){
    let btn = this;
    btnflash(btn);
    
    userColor = btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns();
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns){
    btn.addEventListener("click", btnPress);
}
function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}



