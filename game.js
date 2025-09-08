let btn=document.querySelectorAll(".box");
let rebtn=document.querySelector("#reset");
let msgBox=document.querySelector(".msg-container");
let newbtn=document.querySelector("#newgame");
let msg=document.querySelector("#msg");
let turn0=true;

const winpatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
btn.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box clicked");
        if(turn0){
            box.innerText="X";
            turn0=false;
        }
        else{
            box.innerText="O";
            turn0=true;
        }
        box.disabled=true;
        checkwinner();
    });
    
});
const checkwinner=()=>{
    for(let pattern of winpatterns){
        let pos1=btn[pattern[0]].innerText;
        let pos2=btn[pattern[1]].innerText;
        let pos3=btn[pattern[2]].innerText;
        if(pos1!=""&& pos2!=""&&pos3!=""){
            if(pos1===pos2 && pos2===pos3){
                console.log("winner",pos1);
                showwinner(pos1);
            }
        }
       

    }
}
const showwinner=(winner)=>{
    msg.innerText=`Congratulations!!..The Winner is ${winner}`;
    msgBox.classList.remove("hide");
    disablebtn();
};
const disablebtn=()=>{
    for (let box of btn){
        box.disabled=true;
    }
};
const enablebtn=()=>{
    for (let box of btn){
        box.disabled=false;
        box.innerText="";
    }
};
const rebtngame=()=>{
    turn0=true;
    enablebtn();
    msgBox.classList.add("hide");
};
rebtn.addEventListener("click",rebtngame);
newbtn.addEventListener("click",rebtngame);