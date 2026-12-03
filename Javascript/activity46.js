window.onload = function () {
    var count = 0;
    var button_increment = document.getElementById("increment");
    var button_decrement = document.getElementById("decrement");
    var buttonReset = document.getElementById("button-reset");
    var Interval;
    button_increment.onclick = function () {
        clearInterval(Interval);
        Interval = setInterval(startTimer, 10);
    }

    buttonStop.onclick = function () {
        clearInterval(Interval);
    }

    buttonReset.onclick = function () {
        clearInterval(Interval);
        count = 0;

    }
    function startTimer() {
       count++;
        if (increment = clicked) {
            increment.innerHTML = "0" + increment;
        }
        if (decrement = clicked) {
            decrement.innerHTML = increment - decrement;
        }
    }
}
