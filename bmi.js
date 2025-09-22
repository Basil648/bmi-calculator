let height = document.getElementById("height")
let weight = document.getElementById("weight")
let btn = document.getElementById("button")
let res = document.getElementById("result")
let res1 = document.getElementById("result1")

btn.addEventListener("click", (event) => {
    event.preventDefault()
    let heightinm = height.value / 100;
    let bmi = weight.value / (heightinm * heightinm)

    res1.innerHTML = "Result:" + " " + bmi.toFixed(2)

    if (bmi < 18.5) {
        res.textContent = "under weight 🥀"
        res.style.color = "yellow"
    }
    else if (bmi > 18.5 && bmi <= 24.9) {
        res.textContent = "perfectly normal 👌"
        res.style.color = "green"
    }
    else if (bmi > 25 && bmi <= 29.9) {
        res.textContent = "over weight 😪"
        res.style.color = "orange"
    }
    else if (bmi > 30) {
        res.textContent = "obese 🥙"
        res.style.color = "red"
    }
})






























