const firstEl = document.getElementById("first");
const previousEl = document.getElementById("previous");
const nextEl = document.getElementById("next");
const lastEl = document.getElementById("last");
const checkEl = document.getElementById("check");
const termEl = document.getElementById("term");
const definitionEl = document.getElementById("definition");


let data = []; 
let index = 0;

fetch("flashcards.json")
    .then(response => response.json())
    .then(json => {
        data = Object.entries(json);   // convert object → array pairs
        showCard();                    // show the first card once loaded
    })
    .catch(err => {
        console.error("Error loading flashcards:", err);
    });


/* function getRandomWord() {
    randomTerm = data[Math.floor(Math.random() * data.length)]
    termEl.innerHTML = `<h3>${randomTerm[0]}</h3>`;
    definitionEl.innerHTML = `<h3>${randomTerm[1]}</h3>`;
    
} THIS IS THE OLD LOGIC */

function showCard() {
    let [term, def] = data[index];
    termEl.innerHTML = `<h3>${term}</h3>`;
    definitionEl.innerHTML = `<h3>${def}</h3>`;
    definitionEl.style.display = "none";
}

function typeWriter(text, element, speed = 30) {
    element.innerHTML = "";
    let i = 0;

    let interval = setInterval(() => {
        element.innerHTML += text[i];
        i++;

        if (i === text.length) {
            clearInterval(interval);
        }
    }, speed);
}


checkEl.addEventListener("click", function(){
    definitionEl.style.display = 'flex';
    let defText = data[index][1];
    let defElement = definitionEl.querySelector("h3");
    typeWriter(defText, defElement, 25);
});


firstEl.addEventListener("click", function(){
    index = 0;
    showCard();  
});

previousEl.addEventListener("click", function(){
    if (index > 0) {
    index--;
    showCard();
    }
});

nextEl.addEventListener("click", function(){
    if (index < data.length - 1) {
    index++;
    showCard();
    }   
});

lastEl.addEventListener("click", function(){
    index = data.length - 1;
    showCard();
});






