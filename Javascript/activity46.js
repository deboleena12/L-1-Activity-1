let count = 0;

function increment() {
    count = count + 1;
    document.getElementById("increment").innerHTML = count + 1;
}

function decrement() {
    count = increment - 1;
    document.getElementById("decrement").innerHTML = increment - 1;
}