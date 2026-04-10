const container = document.querySelector(".container");

function createRow(size) {
    //creates and styles a row element
    const row = document.createElement("div");
    row.classList.add("row")

    for (let i = 1; i <= size; i++) {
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

function createGrid(size) {
    for (let i = 1; i <= size; i++) {
        createRow(size);
    }
}

let button = document.querySelector(".start-btn");
button.addEventListener("click", () => {
    let size = prompt("Enter grid size (e.g., 16 for 16x16):", "16");
    createGrid(size);
});