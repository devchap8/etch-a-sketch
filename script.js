const masterBorderSize = 5;
const headerSize = 50;
let gridSize = 32;
let masterSize = window.innerHeight - headerSize;
let pixelColor = "rgb(0, 0, 0)";
let opacitySquareCount = 0;
let maxOpacitySquareCount = 10;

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
    master.style.maxWidth = `${masterSize}px`;
    master.style.maxHeight = `${masterSize}px`;
    master.style.minWidth = `${masterSize}px`;
    master.style.minHeight = `${masterSize}px`;
}

function draw() {
    removeRandomizeEveryPixel();
    const pixels = document.querySelectorAll(".gridPixel");
    for (let pixel of pixels) {
        pixel.addEventListener("mouseover", addDrawEventListeners)
    }
}

function addDrawEventListeners(event) {
    event.target.style.background = `${pixelColor}`;
}

function makeGrid() {
    makeMaster();
    for (let i = 0; i < gridSize; i++) {
        row = getRow();
        master.appendChild(row)
    }
    draw();
}

const newGridButton = document.querySelector(".newGrid");
newGridButton.addEventListener("click", newGrid);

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

const clearGridButton = document.querySelector(".clearGrid");
clearGridButton.addEventListener("click", clearGrid);

function clearGrid() {
    const master = document.getElementById("master");
    master.textContent = "";
    makeGrid();
}

const colorSelect = document.getElementById("colorSelect");
colorSelect.addEventListener("change", changeColor);

function changeColor() {
    pixelColor = colorSelect.value;
    draw();
}

const randomColor = document.querySelector(".randomColor");
randomColor.addEventListener("click", randomizeEveryPixel);

function getRandomColor() {
    randR = Math.floor(Math.random() * 256);
    randG = Math.floor(Math.random() * 256);
    randB = Math.floor(Math.random() * 256);
    return `rgb(${randR}, ${randG}, ${randB})`;
}

function randomizeEveryPixel() {
    removeDraw();
    const pixels = document.querySelectorAll(".gridPixel");
    for (let pixel of pixels) {
        pixel.addEventListener("mouseover", addPixelEventListeners)
    }
}

function addPixelEventListeners(event) {
    event.target.style.background = `${getRandomColor()}`;
}

function removeDraw() {
    const pixels = document.querySelectorAll(".gridPixel");
    for (let pixel of pixels) {
        pixel.removeEventListener("mouseover", addDrawEventListeners)
    }
}

function removeRandomizeEveryPixel() {
    const pixels = document.querySelectorAll(".gridPixel");
    for (let pixel of pixels) {
        pixel.removeEventListener("mouseover", addPixelEventListeners)
    }
}

const progressiveDarkening = document.querySelector(".progressiveDarkening");
progressiveDarkening.addEventListener("click", progressivelyDarken);

function progressivelyDarken() {
    opacitySquareCount = 0;
    maxOpacitySquareCount = prompt("How many squares until full opacity?");
    const pixels = document.querySelectorAll(".gridPixel");
    for (let pixel of pixels) {
        pixel.addEventListener("mouseover", changePixelOpacity);
    }
}

function changePixelOpacity(event) {
    opacitySquareCount++;
    event.target.style.opacity = opacitySquareCount / maxOpacitySquareCount;
}

makeHeader();
makeGrid();

