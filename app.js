var char1 = document.getElementById('char1');
var char2 = document.getElementById('char2');
var left = 0;

function animatedchar() {
    console.log(event.keyCode);
    if (event.keyCode === 39) {
        left = left += 10;
        char1.style.left = left + "px";
        char1.src= "images/readyfight.gif"; 
        char1.style.transform = "scaleX(1)"; 
         char1.style.height = "150px";     
    }
    if (event.keyCode === 37) {
        left = left -= 10;
        char1.style.left = left + "px";
        char1.src= "images/readyfight.gif"; 
        char1.style.transform = "scaleX(-1)" ; 
        char1.style.height = "150px"     
    }
    if(event.keyCode === 13){
        char1.src = "images/kick.gif";
        setTimeout(() => {
            char1.src= "images/action.gif";
            char1.style.height= "180px"
        },1500);
        char1.style.height = "150px"
    }
}
window.onkeydown = animatedchar;