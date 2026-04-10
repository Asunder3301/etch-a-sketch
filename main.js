const container = document.querySelector(".container");

function createGrid(size) {
    container.textContent = "";

    for (let i = 0; i < size; i++) {
        const row = document.createElement("div");
        row.classList.add("row");

        for (let j = 0; j < size; j++) {
            const box = document.createElement("div");
            box.classList.add("box");
            box.addEventListener("mouseenter", () => box.classList.add("hover"));
            row.appendChild(box);
        }
        container.appendChild(row);
    }
}

function getValidInput(input) {
    const size = parseInt(input);
    if(isNaN(size) || size < 1 || size > 100) {
        alert("Please enter a number between 1 and 100.");
        return null;
    }
    return size;
}

let button = document.querySelector(".start-btn");
button.addEventListener("click", () => {
    const size = prompt("Enter grid size (e.g., 16 for 16x16):", "16");
    const validatedSize = getValidInput(size);

    if (validatedSize) { createGrid(validatedSize); }
});