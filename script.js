const masterBorderSize = 5;
const headerSize = 50;
let gridSize = 32;
let masterSize = window.innerHeight - headerSize
let pixelColor = "rgb(0, 0, 0)";
makeHeader();

function makeHeader() {
    const header = document.querySelector(".header");
    header.style.height = `${headerSize}px`;

    const headerButtons = document.querySelectorAll(".headerButton");
    for (const headerButton of headerButtons) {
        headerButton.style.height = `${headerSize / 2}px`;
    }
}

function getRow() {
    const container = document.createElement("container");

    for (let i = 0; i < gridSize; i++) {
        const div = document.createElement("div");
        div.classList.add("gridPixel");
        let boxSize = masterSize / gridSize;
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
}

function draw() {
    const pixels = document.querySelectorAll(".gridPixel");
    for (let pixel of pixels) {
        pixel.addEventListener("mouseover", (event) => {
            event.target.style.background = `${pixelColor}`;
        })
    }
}

function makeGrid() {
    makeMaster();
    for (let i = 0; i < gridSize; i++) {
        row = getRow();
        master.appendChild(row)
    }
    draw();
}

function newGrid() {
    gridSize = parseInt(prompt("New Grid Size? (Max 128)"));
    if (gridSize > 128) {
        gridSize = 128;
    }
    else if (gridSize < 1) {
        gridSize = 1;
    }
    clearGrid();
}

function clearGrid() {
    const master = document.getElementById("master");
    master.textContent = "";
    makeGrid();
}

function changeColor() {
    pixelColor = colorSelect.value;
}

const newGridButton = document.querySelector(".newGrid");
newGridButton.addEventListener("click", newGrid);

const clearGridButton = document.querySelector(".clearGrid");
clearGridButton.addEventListener("click", clearGrid);

const colorSelect = document.getElementById("colorSelect");
colorSelect.addEventListener("change", changeColor);

makeGrid();