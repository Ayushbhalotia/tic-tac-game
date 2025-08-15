const boxes = document.querySelectorAll(".box");
const gameInfo = document.querySelector(".game-info");
const newGameBtn = document.querySelector(".btn");

let currentPlayer;
// current player pata kar sake ki urrent player kon ai uske liye hai ye variable yaha 

let gameGrid;
// game grid jo batayega ki kitna spaces bhara hai konsa position me hai and kab jitnana hao refresh karna hai turn dena hai ki nhi kisiko iss variable se pata chalega 

// game kaha tak pahucha hai 

const winningPositions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
// curent plaer ka default hai x and game =grid ka empty hoga saara space empty hoga starting me 
// saarav wining position likhe hai 

function initGame() {
    currentPlayer = "X";
    gameGrid = ["","","","","","","","",""];
    //UI pr empty bhi karna padega boxes ko
    boxes.forEach((box, index) => {
        box.innerText = "";
        boxes[index].style.pointerEvents = "all";
        // pointer event ko wapas le aaye boxes ke liye 

        //one more thing is missing, initialise box with css properties again
        box.classList = `box box${index+1}`;
        // isse jab winner ho jayega and grren color hoga tab phir se jo css property tha wo wapas de diye ek baar wahi class add karke 

    });
    newGameBtn.classList.remove("active");
    gameInfo.innerText = `Current Player - ${currentPlayer}`;
}
initGame();
// init game ko call karenge jo gamegrid ko empty current player ko x and active new game se hatayega toh wo dikhega nhi and current player ko ui me render karwayeg 

boxes.forEach((box, index) => {
    box.addEventListener("click", () => {
        handleClick(index);
    })
});
// gbox ko click karne par cuurent user ke hisab se waha daalega and wo ek baar cick ho jaane oar dobara cclickable nhi hona chhiye jo ki handleClick karega 
// boxes me loop chala ke saara box me event listener laga diye 

// index se pata chalega konsa box ke upper click hua 
// yadi 0 index hai toh box 1 hai 

function handleClick(index) {
    if(gameGrid[index] === "" ) {
        boxes[index].innerText = currentPlayer;
        gameGrid[index] = currentPlayer;
        boxes[index].style.pointerEvents = "none";
        // pointer event se jo box khali tha uske liye ye chala and usme jo value tha bhar diye and uss box uss boxindex ke liye ab pointer event none yaani waha cursor pinter nhi d=dikhega yaha 

        //swap karo turn ko
        swapTurn();
        //check koi jeet toh nahi gya
        checkGameOver();
    }
}
// handleclick e index hai and gamegrid me chack kar liye jo index hai uss index me koi vlue yaadi hai toh kuch mat karo yadi nhi hai tan jo bx click hua hai jiske ye function call hua hai and jo wo box ka index hai wo box ka index me update karo value ui me karo and uss gamegrid uss index kardo ki ye wala ho gya hai and  swapturn turn ko swap kardo and phir check karo game khatam toh nhi ho gya 

function swapTurn() {
    if(currentPlayer === "X") {
        currentPlayer = "O";
    }
    else {
        currentPlayer = "X";
    }
    //UI Update
    gameInfo.innerText = `Current Player - ${currentPlayer}`;
}
// yaha ui me bhi update kar diye jiska turn aaya hai 

newGameBtn.addEventListener("click", initGame);
// new gaeme buttton jab click karte hai toh sab kuch waisa hi ho jaata hai toh wo call kar rha hai init function ko yaha 

function checkGameOver() {
    let answer = "";

    winningPositions.forEach((position) => {
        //all 3 boxes should be non-empty and exactly same in value
        if( (gameGrid[position[0]] !== "" || gameGrid[position[1]] !== "" || gameGrid[position[2]] !== "") 
            && (gameGrid[position[0]] === gameGrid[position[1]] ) && (gameGrid[position[1]] === gameGrid[position[2]])) {

                //check if winner is X
                if(gameGrid[position[0]] === "X") 
                    answer = "X";
                else {
                    answer = "O";
                } 
                    // check kar liye ki winnig position me position me 0 1 2 me empty th nhi yadi nhi sath hi sab equal toh nhi yadi hai toh x hai ki o yadi x toh answer x phir o 

                //disable pointer events
                boxes.forEach((box) => {
                    box.style.pointerEvents = "none";
                })
// ek baar jeet gya phir thodi click karne denge warna jeetne ke baad bhi chalta rehga isliye pointer band kar diye 

                //now we know X/O is a winner
                boxes[position[0]].classList.add("win");
                boxes[position[1]].classList.add("win");
                boxes[position[2]].classList.add("win");
                // color kar diye box me win class ko add karke 

            }
    });

    //it means we have a winner
    if(answer !== "" ) {
        gameInfo.innerText = `Winner Player - ${answer}`;
        newGameBtn.classList.add("active");
        return;
        // answer yadi khali nhi hai toh jarur winner mil gya hai and usko dikha diye and new game ko active kar diye 

    }

    //We know, NO Winner Found, let's check whether there is tie
    let fillCount = 0;
    gameGrid.forEach((box) => {
        if(box !== "" )
            fillCount++;
    });

    //board is Filled, game is TIE
    if(fillCount === 9) {
        gameInfo.innerText = "Game Tied !";
        newGameBtn.classList.add("active");
    }
// fill count se check kar liye ki kitna boxes bhara hua hai and yadi sab hara hua hai and kuch nhi hua yaha tak ahcha hai toh jarur tie ho gya hoga 
// game chalte rehga yadi sab bhara hua nhi hai and winner nhi hai toh phir se click karenge phir se swapturn() wala and phir se ye wala call hoga aise chalte rehga 

}