window.onload = function () {
    let count = 0;

    function increment() {

        document.getElementById("counter").innerHTML = count;
    }

    function decrement() {

        document.getElementById("counter").innerHTML = count;
    }
    if (count >= 0) {
        count = count + 1
    } else if (count != 0) {
        count = count - 1
    }
}
