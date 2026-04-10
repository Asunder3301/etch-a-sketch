const container = document.querySelector(".container");

function createRow() {
    const row = document.createElement("div");
    row.classList.add("row")

    for (let i = 1; i <= 16; i++) {
        let box = document.createElement("div");
        box.classList.add("box");

        row.appendChild(box);
    }
    container.appendChild(row);
}

createRow();