let userScore=0;
let compScore=0;
let draw=0;
const choices=document.querySelectorAll(".choice");
let reset=document.querySelector(".reset");

const computerChoice=()=>{
    let options=["Rock","Paper","Scissors"];
   const randomchoice= Math.floor(Math.random()*3);
   //random genertes only in range of 0 t 1,so if u want till 2,multiply it by 3,for 10,multiply by 11
 
return options[randomchoice];
}

const playgame=(userchoice)=>{
//generate comp choice
const compchoice=computerChoice();
console.log(`users choice=${userchoice}`);
console.log(`comp choice=${compchoice}`);


if(userchoice===compchoice){
    drawgame();
    draw++;
     document.querySelector('#draw').innerText=draw;
      document.querySelector("#message").style.backgroundColor='#081b31'

}else{
    let userwin=true;
    if(userchoice==='Rock'){
        userwin=(compchoice==='Paper')?false:true;
    }
    else if(userchoice==='Paper'){
        userwin=(compchoice==='Scissors')?false:true;
    }
    else{
        userwin=(compchoice==='Rock')?false:true;
    } 

if(userwin===true){
    userScore++;
    document.querySelector('#users').innerText=userScore;
}
else{
    compScore++;
    document.querySelector('#comps').innerText=compScore;
}
showwinner(userwin,userchoice,compchoice);
}

}
const showwinner=(userwin,userchoice,compchoice)=>{
 if(userwin===true){
    document.querySelector("#message").innerText=`You Win!,${userchoice} beats ${compchoice}`;
    document.querySelector("#message").style.backgroundColor='darkgreen';
 }else{
    document.querySelector("#message").innerText=`You Lost!,${compchoice} beats ${userchoice}`;;
      document.querySelector("#message").style.backgroundColor='red';
 }
}
const drawgame=()=>{
    document.querySelector("#message").innerText="Draw";
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
     const userchoice=choice.getAttribute("id");//to kno which choice was selected
     playgame(userchoice);
    })
})
  const resetgame=()=>{
    userScore=0;
    compScore=0;
    draw=0;
    document.querySelector('#users').innerText=userScore;
    document.querySelector('#comps').innerText=compScore;
    document.querySelector("#message").innerText="Play your move";
    document.querySelector("#message").style.backgroundColor='#081b31';
    document.querySelector('#draw').innerText=draw;
};
reset.addEventListener("click",resetgame);
