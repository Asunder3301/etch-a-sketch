const container = document.querySelector(".container");

function createRow() {
    //creates and styles a row element
    const row = document.createElement("div");
    row.classList.add("row")

    for (let i = 1; i <= 16; i++) {
        //creates and styles a box element
        let box = document.createElement("div");
        box.classList.add("box");

        //changes background color when hovered over
        box.addEventListener("mouseenter", () => {
            box.classList.add("hover")
        })

        row.appendChild(box);
    }
    container.appendChild(row);
}

function createGrid() {
    for (let i = 1; i <= 16; i++) {
        createRow();
    }
}

let button = document.querySelector(".start-btn");
button.addEventListener("click", () => {
    let choice = prompt("Enter a Number:", "0");
    console.log(choice);
});