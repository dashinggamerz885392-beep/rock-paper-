let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");


const gencompchoice = () => {
    const options = ["scissors","paper","rock"];
    const randIdx = Math.floor(Math.random() *3 );
    return options[randIdx];
}

const drawgame  = () => {
    
     msg.innerText = "The game was Draw!Play again";
       msg.style.backgroundColor="#081b31";

}

const showwinner = (userwin, userchoice, compchoice) => {
    if(userwin){
      userscore++;
      userscorepara.innerText = userscore;
        msg.innerText = `You Win! Your ${userchoice} beats $ {compchoice}`;
        msg.style.backgroundColor="green";

    }else {
         compscore++;
      compscorepara.innerText = compscore;
     
         msg.innerText =  `You Lose! ${compchoice} beats Your $ {userchoice}`;
           msg.style.backgroundColor="red";
    }
}

const playgame = (userchoice) => {

const compchoice = gencompchoice();


if (userchoice === compchoice) {
    drawgame();  
}else {
    let userwin = true;
    if (userchoice === "rock"){
        userwin = compchoice === "pepar" ? false : true;
    }else if (userchoice === "pepar"){
        userwin = compchoice === "scissors" ? false : true;
    }else {
         userwin = compchoice === "rock" ? false : true;
    }

    showwinner(userwin, userwin, compchoice);
}

};



choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
       
        playgame(userchoice);
    })
})