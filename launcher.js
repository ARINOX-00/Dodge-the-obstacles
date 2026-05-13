//SETTINGS PANE
let gameSettings ={
   playerName:"",
   difficulty:"easy",
   theme:"car",
   showShadow:true,
   enableBonus:true,
   doubleScore:false,
   gameLength:60,
};


//OPENING THE GAME WINDOW

function openGame(){
    readForm();

    if (!gameSettings.playerName){
        gameSettings.playerName=prompt("Please Enter your Name:");
        if (!gameSettings.playerName) return;
    }

    //STROING THE DATA
    sessionStorage.setItem("gameSettings",JSON.stringify(gameSettings));
    document.cookie=`playerName=${gameSettings.playerName}`;
    window.open("game.html" , "_blank");
}


//SAVING CONFIGURATION
function saveSettings(){
    localStorage.setItem("gameSettings",JSON.stringify(gameSettings));
    alert("The settings were saved")
}


//LOAD CONFIGURATION
function loadSettings(){
    let saved=JSON.parse(localStorage.getItem("gameSettings"));
    if(!saved) return alert("Settings were not saved");

    Object.assign(gameSettings,saved);
    document.getElementById("playerName").value=gameSettings.playerName;
    document.getElementById("gameLength").value=gameSettings.gameLength;
    document.getElementById("difficulty").value=gameSettings.difficulty;
    document.querySelector(`input[name='theme'][value='${gameSettings.theme}']`).checked=true;
    document.getElementById("doubleScore").checked=gameSettings.doubleScore;
    document.getElementById("showShadow").checked=gameSettings.showShadow;
    document.getElementById("enableBonus").checked=gameSettings.enableBonus;

    updatePreview();
}




//UPDATE PREVIEW SHOWCASER
function updatePreview(){
    readForm();
    previewText.textContent=`Player: ${gameSettings.playerName|| "Unknown"}
    Difficulty: ${gameSettings.difficulty}
    Length:${gameSettings.gameLength}s
    Theme:${gameSettings.theme}`;
}



//FORM SETTINGS
function readForm(){
    gameSettings.gameLength=parseInt(document.getElementById("gameLength").value);
    gameSettings.playerName=document.getElementById("playerName").value.trim();
    gameSettings.difficulty=document.getElementById("difficulty").value;
}


//INCLUDED ELEMENTS
const form=document.getElementById("setupForm")
const previewText=document.getElementById("previewText");



//RESETTING SETTINGS
function resetSettings(){
    if(confirm("Do you want to reset all settings ?")){
        form.reset();
        updatePreview();
    }
}


//ACTIONS TO TAKE PLACE
form.addEventListener("input",updatePreview);
document.getElementById("loadSettingsBtn").addEventListener("click",loadSettings);
document.getElementById("saveSettingsBtn").addEventListener("click",saveSettings);
document.getElementById("resetSettingsBtn").addEventListener("click",resetSettings);
document.getElementById("openGameBtn").addEventListener("click",openGame);
document.getElementById("resetSettingsBtn").addEventListener("click",resetSettings);
document.getElementById("instructionsBtn").addEventListener("click", () =>{
    window.location.href="instructions.html";
});


//INTITIALIZER
updatePreview();