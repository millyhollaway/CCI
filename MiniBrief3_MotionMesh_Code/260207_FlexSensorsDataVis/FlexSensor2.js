
//  10 seconds Between each colour change
let ml;
let currentLabel = "Waiting...";
let confidence;

// Middle Circle
let centralLabelHistory = []; // middle circle labels remembered 
let lastUpdateTime = 0;   // remeber last time middle circle was updated
let updateInterval = 10000; // 10 milliseconds

// Weekday Strands
let strandCount = 7; 
let circlesPerStrand = 12; 
let strandColors = [];               // 2D array [day][circle]
let currentStrand = 0;
let currentCircle = 0;

// Weekday strands positions
let cx = 450;
let cy = 450;
let ringRadius = 100;
let chainSpacing = 20;

function setup() {
  createCanvas(900, 900);

  // create weekday strands
  for (let i = 0; i < strandCount; i++) {
    strandColors[i] = [];
    for (let j = 0; j < circlesPerStrand; j++) {
      strandColors[i][j] = color(100); // default grey
    }
  }

  // Connect ML bridge
  ml = new MLBridge();

  ml.onPrediction((data) => {
    if (data.label) {
      currentLabel = data.label;
      confidence = int(data.confidence * 100) + "%"; //splitting the data

      // Middle Circles remember for the last 10 seconds so can take the mode from the last 10 seconds
      centralLabelHistory.push(currentLabel);

      // Change colours on weekday strand every 10 seconds
      if (millis() - lastUpdateTime >= updateInterval) {
        lockInNextCircleColorFromMiddleCircle();
        centralLabelHistory = []; // reset buffer
        lastUpdateTime = millis();
      }
    }
  });
}

function draw() {
  background(20);

  fill(255);
  text(`x: ${mouseX}, y: ${mouseY}`, 200, 40);

  fill(255);
  ellipse(cx, cy, 200);

  if (currentLabel === "class_1") {
    fill(0, 255, 0);
    ellipse(cx, cy, 200);
    fill(0);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("Standing", cx, cy);
  }
  if (currentLabel === "class_2") {
    fill(255, 165, 0);
    ellipse(cx, cy, 200);
    fill(0);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("Stretched", cx, cy);
  }
  if (currentLabel === "class_3") {
    fill(255, 140, 0);
    ellipse(cx, cy, 200);
    fill(0);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("Overstraining", cx, cy);
  }

  // Week strands of circles
  for (let i = 0; i < strandCount; i++) {
    let angle = TWO_PI / 7 * i;
    let x = cx + cos(angle) * ringRadius;
    let y = cy + sin(angle) * ringRadius;

    for (let j = 0; j < circlesPerStrand; j++) {
      let dx = cos(angle) * (j + 1) * chainSpacing;
      let dy = sin(angle) * (j + 1) * chainSpacing;

      fill(strandColors[i][j]);
      ellipse(x + dx, y + dy, 20);
    }
  }

  // Days of the week
  fill(255);
  textSize(22);
  textAlign(CENTER, CENTER);
  text("MON", 368, 86);
  text("TUE", 682, 151);
  text("WED", 850, 450);
  text("THU", 700, 750);
  text("FRI", 370, 812);
  text("SAT", 106, 605);
  text("SUN", 106, 280);
}

 // Change colours on weekday strand every 10 seconds based on middle circle
function lockInNextCircleColorFromMiddleCircle() {
  if (centralLabelHistory.length === 0) return;

  // find mode of central labels
  let counts = {};
  let dominantLabel = null;
  let max = 0;

  for (let label of centralLabelHistory) {
    counts[label] = (counts[label] || 0) + 1;
    if (counts[label] > max) {
      max = counts[label];
      dominantLabel = label;
    }
  }

  // assign colour to next circle
  strandColors[currentStrand][currentCircle] = labelToColor(dominantLabel);

  // move to next circle / strand
  currentCircle++;
  if (currentCircle >= circlesPerStrand) {
    currentCircle = 0;
    currentStrand = (currentStrand + 1) % strandCount;
  }
}

// Colour Mapping of Classes
function labelToColor(label) {
  if (label === "class_1") return color(0, 255, 0);
  if (label === "class_2") return color(255, 165, 0);
  if (label === "class_3") return color(255, 140, 0);
  return color(150);
}

//Irti Questions
//How can you have multiple sensors data running through ML bridge at the same time and separate the data?
//If i were to get that to work somehow with the flex sensors how would i then join all that data into one in p5.js and take an average from all the data points?
//Is it even worth it to do that?
//In the new update can you use it without firefox, has it fixed remembering the class that you had?
//When i reload the training data even when i had x3 or x4 classes it will show them in the data but only show x2 in the training section
//Improvments i'm thinking about, button to then take you to a summary of your day. Save data button?
//How can i make the interface more dynamic which is attainable? 
//I i were to kep one flex sensor but include a haptic element with it, same as above how would i have x2 elements working off of ml bridge at the same time?
//Could i make your phone vibrate when you're overworking rather than the device itself, if so how would i do this?


