let walkers = [];
let defaultgrid = 10; // starting grid size

function setup() {
  createCanvas(1000, 1000);
  background(0);
}

// press mouse to add a new walker
function mousePressed() {
  // default values
  let stepVal = defaultgrid;
  let sizeVal = 5;

  //inherit last walker's stepSize & size if exists
  if (walkers.length > 0) {
    let last = walkers[walkers.length - 1];
    stepVal = last.stepSize;
    sizeVal = last.size;
  }

  //snap to size of stepVal grid
  let gx = round(mouseX / stepVal) * stepVal;
  let gy = round(mouseY / stepVal) * stepVal;

  // create new walker
  walkers.push(new Walker(gx, gy, stepVal, sizeVal));
}

function keyPressed() {
  // x to clear all walkers
  if (key === 'x' || key === 'X') {
    walkers = [];
    background(0);
  }

  // up arrow to increase stepSize & size
  if (keyCode === UP_ARROW) {
    for (let w of walkers) {
      w.gridUp();
    }
  }

  // down arrow to decrease stepSize & size
  if (keyCode === DOWN_ARROW) {
    for (let w of walkers) {
      w.gridDown();
    }
  }
}

function draw() {
  // background(0, 0, 0, 15); 

  for (let w of walkers) {
    w.step();
    w.show();
  }
}

//walker class
class Walker {
  constructor(x, y, stepSize, size) {
    this.x = x;
    this.y = y;
    this.stepSize = stepSize;        // grid
    this.size = size;                // size of point
    this.c = color(random(150, 255), 100);
  }

  step() {
    let r = floor(random(4)); // round off to 0~3
    if (r === 0) this.x += this.stepSize;   // right
    if (r === 1) this.x -= this.stepSize;   // left
    if (r === 2) this.y += this.stepSize;   // down
    if (r === 3) this.y -= this.stepSize;   // up

    //prevent going off screen
    this.x = constrain(this.x, 0, width);
    this.y = constrain(this.y, 0, height);
  }

  show() {
    stroke(this.c);
    strokeWeight(this.size);
    point(this.x, this.y);
  }

  //step size + size up
  gridUp() {
    this.stepSize += 2.5;
    this.size += 2.5;
  }

  //step size + size down
  gridDown() {
    this.stepSize = max(5, this.stepSize - 2.5);
    this.size = max(2.5, this.size - 2.5);
  }
}