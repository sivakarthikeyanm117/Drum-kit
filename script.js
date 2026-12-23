document.querySelector('.keys').addEventListener("click", (e)=>{
    playSound(e.target.innerHTML);
    console.log(e.target.innerHTML)
    
});
document.addEventListener("keypress",(e)=>{
    playSound(e.key);
    console.log(e.key)
    
});



function playSound(key){
     key = key.toLowerCase()
    switch(key){
        
        case "w":
            var audio = new Audio("./sounds/crash.mp3");
            audio.play();
            break;
        case "a":
            var audio = new Audio("./sounds/kick-bass.mp3");
            audio.play();
            break;
        case "s":
            var audio = new Audio("./sounds/snare.mp3");
            audio.play();
            break;
        case "d":
            var audio = new Audio("./sounds/tom-1.mp3");
            audio.play();
            break;
        case "f":
            var audio = new Audio("./sounds/tom-2.mp3");
            audio.play();
            break;
        case "j":
            var audio = new Audio("./sounds/tom-3.mp3");
            audio.play();
            break;
        case "k":
            var audio = new Audio("./sounds/tom-4.mp3");
            audio.play();
            break;
            
    }

}