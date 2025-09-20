let users=0;
let comps=0;
const userspara=document.querySelector("#user-score");
const compspara=document.querySelector("#comp-score");
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
genComputerChoice=()=>{
    let choices=["rock","paper","scissor"];
    let randind=Math.floor(Math.random()*3);
    return choices[randind];
}
const playGame =(userChoice)=>{
    const compChoice=genComputerChoice();
    if(userChoice==compChoice){
        drawGame();
    }else{
        let userWin=true;
        if(userChoice=="rock"){
            userWin=compChoice=="paper"?false:true;
        }else if(userChoice=="paper"){
            userWin=compChoice=="rock"?true:false;
        }else{
            userWin=compChoice=="rock"?false:true;
        }
        showWinner(userWin,userChoice,compChoice);
    }
    
};
const drawGame=()=>{
    msg.innerText="Game is Draw! Play again";
};
const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        users++;
        userspara.innerText=users;
        msg.innerText=`You win! Your ${userChoice} beats ${compChoice}.`;
    }else{
        comps++;
        compspara.innerText=comps;
        msg.innerText=`You lost! ${compChoice} beats your ${userChoice}`;
    }
};
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice= choice.getAttribute("id");
        playGame(userChoice);
    })
})