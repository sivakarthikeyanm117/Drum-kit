let keys = document.querySelector(".keys")
let keyCollection = document.querySelectorAll(".key");
window.addEventListener("keydown", playSound);
keys.addEventListener("click", playSound1);
keyCollection.forEach(element => {
    element.addEventListener("transitionend", removeTransition)
    
});
function playSound(e){
    let audio = document.querySelector(`audio[data-key="${e.keyCode}"]`);
    let key = document.querySelector(`.key[data-key="${e.keyCode}"]`)
    if(!audio) return;
    audio.currentTime = 0;
    audio.play();
    key.classList.add("keyAnimate")




}
function playSound1(e){

    if(!e.target) return;
   let audio = document.querySelector(`audio[data-key="${e.target.dataset.key}"]`);
    let key = document.querySelector(`.key[data-key="${e.target.dataset.key}"]`)
   
    if(!audio) return;
    audio.currentTime = 0;
    audio.play();
    key.classList.add("keyAnimate")


}

function removeTransition(e){
    if(e.propertyName!== "transform") return;
    this.classList.remove("keyAnimate");

}