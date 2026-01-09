let gameSequence=[];
let userSequence=[];
let level=0;
let started=false;
let btns=["green","pink","yellow","purple"];
let allBtns = document.querySelectorAll(".btn");

for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started==false){
        alert("Game Started");
        started=true;
        levelUp();
    }
});

function levelUp(){
    userSequence=[];
    level++;
    h2.innerHTML=`level ${level}`;

    let randomidx=Math.floor(Math.random()*btns.length);
    let randColor=btns[randomidx];
    let randbtn=document.querySelector(`.${randColor}`);
    gameSequence.push(randColor);
    console.log(gameSequence);
    gameFlash(randbtn);
}
function checkAns(idx)
{

    if(userSequence[idx]===gameSequence[idx])
    {
        if(userSequence.length===gameSequence.length)
        {
          setTimeout(levelUp,1000);
        }
    }else{
       h2.innerHTML=`Game Over!!!! <br> Your Score is ${level} !!!Start Again Press Any Key!!!!`;
       document.querySelector("body").style.backgroundColor="red";
       setTimeout(function(){
        document.querySelector("body").style.backgroundColor="white";
       },1000);
       reset();
    }
}

function btnPress()
{
    console.log(this);
    let btn=this;
    userFlash(btn);

    let userColor=btn.getAttribute("id");
    userSequence.push(userColor);
    checkAns(userSequence.length-1);
}
function gameFlash(btn)
{
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },200);
}

function userFlash(btn)
{
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },200);
}
function reset()
{
    started=false;
    gameSequence=[];
    userSequence=[];
    level=0;
}