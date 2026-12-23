document.querySelector('.keys').addEventListener("click", (e)=>{
    playSound(e.target.innerHTML);
    makeAnimation(e.target.innerHTML)
    
    
    
});
document.addEventListener("keypress",(e)=>{
    playSound(e.key);
    makeAnimation(e.key);
    
    
});

function makeAnimation(key){
    var Btn = document.querySelector("."+key.toLowerCase()) 
    Btn.classList.toggle("keyAnimate");
    console.log(key)
    console.log(key)
    setTimeout(()=>{Btn.classList.toggle("keyAnimate")

    },90)
}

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