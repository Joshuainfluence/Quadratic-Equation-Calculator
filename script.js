const button = document.getElementById("submit")
button.onclick = function (e) {
    // e.preventDefault
    const explanation = document.getElementById("explanation")
    const message = document.getElementById('message')
    message.style.display = 'block'
    let display = ""


    let a = document.getElementById("a").value
    let b = document.getElementById("b").value
    let c = document.getElementById("c").value

    a = parseInt(a)
    b = parseInt(b)
    c = parseInt(c)

    if (a === "" || b === "" || c === "") {
        message.style.color = 'red'
        message.style.background = "rgba(255, 0, 0, 0.3)"
        display = "Error: Fields cannot be empty"
        message.textContent = display

    }

  



}