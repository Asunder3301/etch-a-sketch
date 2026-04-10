//function that creates 16x16 grid
function createRow() {
    const container = document.querySelector(".container");

    for (let i = 1; i <= 16; i++) {
        let box = document.createElement("div");
        box.classList.add("box");

        container.appendChild(box);
    }
}

createRow();