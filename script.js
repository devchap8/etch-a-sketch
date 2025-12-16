masterBorderSize = 5

function getRow(gridSize) {
    const container = document.createElement("container");

    for (let i = 0; i < gridSize; i++) {
        const div = document.createElement("div");
        div.classList.add("gridPixel");
        const boxSize = (window.innerHeight / gridSize) - (masterBorderSize / gridSize);
        div.style.width = `${boxSize}px`;
        div.style.height = `${boxSize}px`
        container.appendChild(div);
    }
    return container;
}

function makeMaster() {
    const master = document.getElementById("master");
    master.style.maxWidth = `${window.innerHeight}px`;
    master.style.maxHeight = `${window.innerHeight}px`;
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
}

makeGrid(64);
draw();