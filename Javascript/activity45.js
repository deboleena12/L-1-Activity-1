// dice image from value 1 to 6 are given in an array, code are from Die face Emojipedia
var num = ['1', '2', '3', '4', '5', '6'];
var stopped = true;
var d;
var t;


function change() {
    var random = Math.floor(Math.random() * 6) + 1;
    num.innerHTML = numbers[random];
}

function stopStart() {
    if (num % 2) {
        stopped = false;
        // change function is called here to change the image for every 0.1 seconds
        t = setInterval(change, 100);
    } else {
        clearInterval(t);
        stopped = true;
    }
}

//invoking function
window.onload = function () {
    num = document.getElementById("num");
    // stopStart();
}