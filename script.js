var grid = document.getElementById("grid");
const colorButtons = document.querySelectorAll(".color");
const toolButtons = document.querySelectorAll(".tool");
var customColor = document.getElementById("customColor");
const currentColorBox = document.getElementById("currentColorBox");
let sizeSelect = document.getElementById("sizeSelect");
const downloadBtn = document.getElementById("downloadBtn");

var currentColor = "black";
let tool = "pencil";
let gridSize = 16;
var mouseDown = false;
let lastColor = "";
var count = 0;

document.addEventListener("mousedown", function () {
  mouseDown = true;
});
document.addEventListener("mouseup", function () {
  mouseDown = false;
});

function makeGrid(size) {
  grid.innerHTML = "";
  grid.style.gridTemplateColumns = "repeat(" + size + ", 1fr)";
  grid.style.gridTemplateRows = "repeat(" + size + ", 1fr)";

  for (let i = 0; i < size * size; i++) {
    let pixel = document.createElement("div");
    pixel.classList.add("pixel");

    pixel.addEventListener("mousedown", function () {
      paint(pixel);
    });

    pixel.addEventListener("mouseover", function () {
      if (mouseDown == true) {
        if (tool != "fill") {
          paint(pixel);
        }
      }
    });

    grid.appendChild(pixel);
  }
  console.log("grid made");
}

function paint(pixel) {
  count = count + 1;
  if (tool == "pencil") {
    pixel.style.backgroundColor = currentColor;
  }
  if (tool == "eraser") {
    pixel.style.backgroundColor = "";
  }
  if (tool == "fill") {
    fill(pixel);
  }
}

function fill(startPixel) {
  let pixels = document.querySelectorAll(".pixel");
  let oldColor = startPixel.style.backgroundColor;
  let start = Array.from(pixels).indexOf(startPixel);

  let toCheck = [start];
  let checked = [];

  while (toCheck.length > 0) {
    let i = toCheck.pop();

    if (checked[i] == true) continue;
    checked[i] = true;

    if (pixels[i].style.backgroundColor != oldColor) continue;
    pixels[i].style.backgroundColor = currentColor;

    let row = Math.floor(i / gridSize);
    let col = i % gridSize;

    if (col > 0) toCheck.push(i - 1);
    if (col < gridSize - 1) toCheck.push(i + 1);
    if (row > 0) toCheck.push(i - gridSize);
    if (row < gridSize - 1) toCheck.push(i + gridSize);
  }
}

function setColor(color) {
  currentColor = color;
  currentColorBox.style.backgroundColor = color;

  if (tool == "eraser") {
    setTool("pencil");
  }
}

colorButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    setColor(button.style.backgroundColor);
  });
});

customColor.addEventListener("input", function () {
  setColor(customColor.value);
});

function setTool(newTool) {
  tool = newTool;
  document.getElementById("pencil").classList.remove("active");
  document.getElementById("eraser").classList.remove("active");
  document.getElementById("fill").classList.remove("active");
  document.getElementById(newTool).classList.add("active");
  console.log(tool);
}

document.getElementById("pencil").addEventListener("click", function () {
  setTool("pencil");
});
document.getElementById("eraser").addEventListener("click", function () {
  setTool("eraser");
});
document.getElementById("fill").addEventListener("click", function () {
  setTool("fill");
});

sizeSelect.addEventListener("change", function () {
  gridSize = Number(sizeSelect.value);
  makeGrid(gridSize);
});

function clearGrid() {
  if (confirm("Are you sure you want to clear your art?") == true) {
    makeGrid(gridSize);
  }
}

downloadBtn.addEventListener("click", function () {
  var c = document.createElement("canvas");
  c.width = gridSize * 20;
  c.height = gridSize * 20;
  var ctx = c.getContext("2d");

  var pixels = document.querySelectorAll(".pixel");
  for (var i = 0; i < pixels.length; i++) {
    var x = (i % gridSize) * 20;
    var y = Math.floor(i / gridSize) * 20;
    if (pixels[i].style.backgroundColor == "") {
      ctx.fillStyle = "white";
    } else {
      ctx.fillStyle = pixels[i].style.backgroundColor;
    }
    ctx.fillRect(x, y, 20, 20);
  }

  var a = document.createElement("a");
  a.download = "my-pixel-art.png";
  a.href = c.toDataURL();
  a.click();
});

makeGrid(gridSize);
