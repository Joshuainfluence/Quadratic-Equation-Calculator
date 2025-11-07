const button = document.getElementById("submit")
button.onclick = function (e) {
    // e.preventDefault
    // const explanation = document.getElementById("explanation")
    const message = document.getElementById('message')

    let display = ""


    let a = document.getElementById("a").value
    let b = document.getElementById("b").value
    let c = document.getElementById("c").value



    if (a === "" || b === "" || c === "") {
        message.style.color = 'red'
        message.style.display = 'block'

        message.style.background = "rgba(255, 0, 0, 0.3)"
        display = "Error: Fields cannot be empty"
        message.textContent = display

    }

    function quadraticSolving(a, b, c) {

        var positive_quadrant = -1 * b + Math.sqrt((b ** 2 - 4 * a * c))

        var negative_quadrant = -1 * b - Math.sqrt((b ** 2 - 4 * a * c))
        var d = 2 * a;
        var result = "The roots are x = " + positive_quadrant / d + " and " + negative_quadrant / d;

        return result;
    }







}