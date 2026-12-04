let count = 0;

function increment() {
    count = count + 1;
    document.getElementById("increment").innerHTML = count;
}

function decrement() {
    count = increment - 1;
    document.getElementById("decrement").innerHTML = count;
}