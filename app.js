let boxes=document.querySelectorAll(".box");
let restBtn=document.querySelector("#reset-btn");
let newGameBtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turnO=true; //playerX,playerO
const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];




boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        console.log("box was clixk");
        if(turnO){
            box.innerText="O";
            turnO=false;
        }else{
            box.innerText="X";
            turnO=true;
        }   
        box.disabled =true;
        checkWinner();

    });
});
const disabledBoxes=()=>{
    for(box of boxes){
        box.disabled=true;
    }
};
const enabledBoxes=()=>{
    for(box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};


const resetGame=()=>{
    turnO=true;
    enabledBoxes();
    msgContainer.classList.add("hide");
};


const showWinner=(winner)=>{
    msg.innerText=`${winner} is the winner`;
    msgContainer.classList.remove("hide");
    disabledBoxes();
};


const checkWinner=()=>{
    for(pattern of winPatterns){
       
        let pas1Val=boxes[pattern[0]].innerText;
        let pas2Val=boxes[pattern[1]].innerText;
        let pas3Val=boxes[pattern[2]].innerText;
        if(pas1Val!="" && pas1Val==pas2Val && pas2Val==pas3Val){
            console.log(`${pas1Val} is the winner`);
            // alert(`${pas1Val} is the winner`);
            // resetGame();
            // return;

            showWinner(pas1Val);

        }
    }

};

newGameBtn.addEventListener("click",resetGame);
restBtn.addEventListener("click",resetGame);