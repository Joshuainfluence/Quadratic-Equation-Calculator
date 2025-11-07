const button = document.getElementById("submit")
button.onclick = function (e) {
    e.preventDefault
    const explanation = document.getElementById("explanation")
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

    } else {

        function quadraticSolving(a, b, c) {

            var positive_quadrant = -1 * b + Math.sqrt((b ** 2 - 4 * a * c))

            var negative_quadrant = -1 * b - Math.sqrt((b ** 2 - 4 * a * c))
            var d = 2 * a;
            var result = "The roots are x = " + positive_quadrant / d + " and " + negative_quadrant / d;

            return result;
        }

        function quadraticSolvingExp(a, b, c) {
            let d = -1 * b;
            let e = b * b;
            let f = -4 * a * c;
            let g = 2 * a;
            let h = e + f;
            let i = Math.sqrt(h);
            let j = d + i;
            let k = d - i;
            let l = j / g;
            let m = k / g;

            var result = `<b> Explanation</b> <br> Note: <code>-1 + -1 = -2, -1 x - 1 = 2, -1 + 1 = 0, 1 + 1 = 2</code>.</i> <br> x = (−𝑏 ± √(𝑏^2 − 4𝑎𝑐))/2𝑎<br> Where a = ${a} , b = ${b}, and c = ${c} <br> x = (− x ${b} ± √((${b}^2) − 4 x ${a} x ${c}))/2 x ${a} <br> (- x ${b}<sup>2</sup> = ${b} x ${b} = ${e})<br> (-4 x ${a} x ${c} = ${f})<br> x = (− x ${b} ± √(${e} ${f})) / ${g} <br> x = (${d} ± √(${h})) / ${g} <br> so we know that the √${h} = ${i} <br> x = (${d} ± ${i}) / ${g} <br> We will now split the equation into two because of the '±' sign <br> x = (${d} + ${i}) / ${g} or x = (${d} - ${i}) /${g}<br> x = ${j} / ${g} or x = ${k} / ${g} <br>  x = ${l} or x = ${m} <br> x = ${l} or ${m} ✅`;

            return result;

        }


        explanation.style.display = "block"
        explanation.style.background = "rgba(0, 208, 0, 0.3)"
        explanation.style.color = "green"
        explanation.style.marginTop = "1rem"
        explanation.style.fontSize = "1.2rem"

        explanation.innerHTML = quadraticSolvingExp(a, b, c)

        message.style.color = 'green'
        message.style.display = 'block'

        message.style.background = "rgba(0, 208, 0, 0.2)"
        display = quadraticSolving(a, b, c)
        message.textContent = display

        document.querySelectorAll(input).value = ""
    }

}

const refresh = document.getElementById("refresh")
refresh.onclick = function () {
    window.location.href = "index.html"
}

