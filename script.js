const textElement = document.querySelector("h1")

let text = textElement.textContent;

let arrOfAlphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
let len = arrOfAlphabet.length;

let iteration = null;
let timer = null

textElement.addEventListener("pointerover", function (e) {
    clearInterval(timer)
    iteration = 0;
    
    timer = setInterval(() => {

        let str = text.split("").map((letter, index) => {
            if (index < iteration) return letter
            return arrOfAlphabet[Math.floor(Math.random() * len)]
        }).join("")
        textElement.textContent = str
        if(iteration >= text.length) clearInterval(timer)
        iteration += 1
    }, 50)
})