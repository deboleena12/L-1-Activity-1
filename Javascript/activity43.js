window.onload = function () {
    let count = 0;

    function increment() {
        count = count + 1;
        document.getElementById("display").innerHTML = count;
    }

    function decrement() {
        count = count - 1;
        document.getElementById("display").innerHTML = count;
    }
}
