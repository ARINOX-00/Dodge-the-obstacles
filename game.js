//GAME FEATURES

let game = {
    player:{
        name:"",
        score:0,
        lives:5,
        dodged:0,
        bonusScore:0
    },


running:false,
interval:null,
obstacles:[],
timeLeft:180
};

//LOADING INTO THE GAME SETTINGS
let settings =JSON.parse(sessionStorage.getItem("gameSettings")) ||{};


//THE ELEMENTS OF THE GAMES TEXTS TO BE DISPLAYED AT THE PLAYER
const gameArea = document.getElementById("gameArea");
const player = document.getElementById("player");
const messageArea=document.getElementById("messageArea");
const displayScore=document.getElementById("displayScore");
const displayBonuses=document.getElementById("displayBonuses");
const displayLives=document.getElementById("displayLives");
const displayPlayer=document.getElementById("displayPlayer");
const displayTimeLeft=document.getElementById("displayTimeLeft");



//INTITIALIZING GAME
function initGame(){
    game.player.name =(settings.playerName || "Player").trim();
    game.timeLeft=settings.gameLength || 60;
    displayPlayer.textContent=game.player.name;
    displayTimeLeft.textContent=game.timeLeft + " s";

    if(settings.showShadow) player.classList.add("shadow");
    applyDifficulty();
}


//DIFFICULTY ADJUSTER
let speed = 10;
let spawnRate=800;

function applyDifficulty(){
  if (settings.difficulty==="easy"){
     speed=10;
     spawnRate=500;

  }


  else if (settings.difficulty==="medium"){
    speed= 20;
    spawnRate=350;
  }

 else if (settings.difficulty==="hard"){
    speed= 30;
    spawnRate=250;
  }

}


//BEGINNING GAME
function startGame(){
    if(game.running) return;

    game.running=true;
    messageArea.textContent ="Game has Begun"

    startLoop();
    startTimer();
}

//GAME LOOP


// GAME LOOP
function startLoop() {
 game.interval = setInterval(() => {

    moveEntities();   // smooth movement
    updateScore();

    if (Math.random() < 0.3) spawnObstacle();
    if (settings.enableBonus && Math.random() < 0.1) spawnBonus();

}, 100);
}
//BRINGING ENTITY
function spawnObstacle() {
    let el = document.createElement("div");
    el.className = "entity obstacle";

    el.style.width = "50px";
    el.style.height = "50px";
   let maxWidth=gameArea.clientWidth - 50;
   el.style.left=Math.floor(Math.random() * maxWidth) + "px"
    el.style.top = "0px";

    gameArea.appendChild(el);
    game.obstacles.push(el);
}

function spawnBonus() {
    let el = document.createElement("div");
    el.className = "entity bonus";

    el.style.width = "50px";
    el.style.height = "50px";
   let maxWidth=gameArea.clientWidth - 50;
   el.style.left=Math.floor(Math.random() * maxWidth) + "px"
    el.style.top = "0px";

    gameArea.appendChild(el);
    game.obstacles.push(el);
}



//TIMER OF THE GAME
function startTimer(){
let timer= setInterval(() => {
     if(!game.running) return;
     game.timeLeft--;
     displayTimeLeft.textContent=game.timeLeft + " s";

     if (game.timeLeft <=0){
        clearInterval(timer);
        endGame();
     }
    },1000);


}


//MOVING ENTITIES
function moveEntities(){
    game.obstacles.forEach(el=>{
        let top=parseInt(el.style.top);
        el.style.top=(top + speed) + "px";

        if (top > 800){
            el.remove();
            game.obstacles=game.obstacles.filter(o=> o !==el);
            game.player.dodged++;
        }

        checkCollision(el);
    });
}


//COLLISION

function checkCollision(el){
    let p=player.getBoundingClientRect();
    let o=el.getBoundingClientRect();

    let hit=
    p.left<o.right &&
    p.right>o.left &&
    p.top<o.bottom &&
    p.bottom>o.top;


    if(hit){
        el.remove();
        game.obstacles=game.obstacles.filter(o => o !==el);

        if(el.classList.contains("bonus")){
            game.player.score +=20;
            game.player.bonusscore++;
            displayBonuses.textContent=game.player.bonusscore;
            alert("Bonus gained");
        } else{
            game.player.lives--;
            alert("player has collided");

            if(game.player.lives <=0){
                endGame();
            }
        }
    }
}


//SCORE UPDATE
function updateScore(){
    let add= settings.doubleScore ? 2:1;
    game.player.score +=add;
    displayScore.textContent=game.player.score;
    displayLives.textContent=game.player.lives;
}



//GAME OVER 
function endGame(){
clearInterval(game.interval);
game.running=false;

alert("Game Over")

//TOP SCORE IN NOTIFICATION
     document.cookie=`bestScore=${game.player.score}`;
}




//BUTTON ASSIGNING

document.getElementById("startBtn").addEventListener("click",startGame);

document.getElementById("pauseBtn").addEventListener("click", () => {
    if (!game.running){
        game.running=true;
        startLoop();
    } else{
        game.running=false;
        clearInterval(game.interval);
    }
});


document.getElementById("resetBtn").addEventListener("click" ,() => {
    if(confirm("Restart game?")) location.reload();
});


document.getElementById("saveBtn").addEventListener("click", () => {
    sessionStorage.setItem("gameState", JSON.stringify(game));
    alert("Game progress saved")
});


document.getElementById("loadBtn").addEventListener("click",() => {
    let saved = JSON.parse(sessionStorage.getItem("gameState"));
    if(!saved) return alert("You have not saved your progress");
    Object.assign(game,saved);
    alert("Game loaded!");
});


document.getElementById("backBtn").addEventListener("click", () => {
    window.close();
});

//MOVEMENT OF PLAYER

document.addEventListener("keydown", (e) => {
    let left=player.offsetLeft;
    if(e.key==="ArrowLeft") player.style.left=(left-40) +"px";
    if(e.key==="ArrowRight") player.style.left=(left+40) +"px";
});
//THE INITIAL STARTER OF THE GAME
initGame();
