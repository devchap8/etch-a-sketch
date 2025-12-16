const masterBorderSize = 5;
const headerSize = 50;
let gridSize = 32;
makeHeader();

function makeHeader() {
    header = document.querySelector(".header");
    header.style.height = `${headerSize}px`;

    headerButton = document.querySelector(".headerButton");
    headerButton.style.height = `${headerSize / 2}px`
}

function getRow(gridSize) {
    const container = document.createElement("container");

    for (let i = 0; i < gridSize; i++) {
        const div = document.createElement("div");
        div.classList.add("gridPixel");
        const boxSize = (window.innerHeight / gridSize) - (masterBorderSize / gridSize)
        - (headerSize / gridSize);
        div.style.width = `${boxSize}px`;
        div.style.height = `${boxSize}px`
        container.appendChild(div);
    }
    return container;
}

function makeMaster() {
    const master = document.getElementById("master");
    master.style.maxWidth = `${window.innerHeight - headerSize}px`;
    master.style.maxHeight = `${window.innerHeight - headerSize}px`;
    master.style.minWidth = `${window.innerHeight - headerSize}px`;
    master.style.minHeight = `${window.innerHeight - headerSize}px`;
    master.style.border = `${masterBorderSize}px solid black`
}

function draw() {
    const pixels = document.querySelectorAll(".gridPixel");
    for (let pixel of pixels) {
        pixel.addEventListener("mouseover", (event) => {
            event.target.style.background = "black";
        })
    }
}

function makeGrid(gridSize) {
    makeMaster();
    for (let i = 0; i < gridSize; i++) {
        row = getRow(gridSize);
        master.appendChild(row)
    }
    draw();
}

function newGrid() {
    const master = document.getElementById("master");
    master.textContent = "";
    gridSize = parseInt(prompt("New Grid Size? (Max 128)"));
    if (gridSize > 128) {
        gridSize = 128;
    }
    else if (gridSize < 1) {
        gridSize = 1;
    }
    makeGrid(gridSize);
}

// New Grid Button
const newGridButton = document.querySelector(".newGrid");
newGridButton.addEventListener("click", newGrid);

makeGrid(gridSize);