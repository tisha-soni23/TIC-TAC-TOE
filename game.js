let btns=document.querySelectorAll('.box');
let resetbtn=document.querySelector('#reset');
let newgame=document.querySelector('#newgame');
let msgbox=document.querySelector('.msg-container');
let msgtext=document.querySelector('#msg');
let h1=document.querySelector('h1');
let start=true;
let winnerpatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]
btns.forEach(btn=> {
    btn.addEventListener('click',function(){
     if(start){
        btn.innerText='X';
        btn.style.color="#538f8c";
        start=false;
     }
     else{
        btn.innerText='O';
         btn.style.color="#60435f";
        start=true;
     }
     console.log(start);
     btn.disabled=true;
     winner();

  })
 

});

function winner(){
for(let pattern of winnerpatterns){
    let pos1=btns[pattern[0]].innerText;
    let pos2=btns[pattern[1]].innerText;
    let pos3=btns[pattern[2]].innerText;
    if(pos1!=''&&pos2!=''&&pos3!=''){
        if(pos1===pos2&&pos2===pos3){
            console.log("winner",pos1);
            msgprint(pos1);
        }
       else{
        let filledboxes = [...btns].filter(btn => btn.innerText !== "").length;
         if (filledboxes === 9) {       
         h1.innerText='oops! TIE';
         msgbox.classList.add("hide");

       }
    }

    }
}
}

function msgprint(pos1) {
  
  msgbox.classList.remove("hide");
  msgtext.innerText=`The winner is ${pos1}`;
  if(pos1=='X'){
        start=true;
    }
    else{
         start=false;
    }
   

}
function reset(){
  
    msgbox.classList.add("hide");
    h1.innerText="Tic Tac Toe"
    btns.forEach(btn => {
        btn.innerText="";
        btn.disabled=false;
    });  
    

}
resetbtn.addEventListener('click',reset);
newgame.addEventListener('click',reset); 
