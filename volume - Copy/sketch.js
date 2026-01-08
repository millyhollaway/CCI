// let people = [];
// let data;
// let peopleSlider;

// async function setup() {

//   createCanvas(600, 800);
//   angleMode(DEGREES); //allows the code to read angles in degrees instead of radians which is the defult

//    //data = loadTable(url, ',', 'header');
//   data = await loadTable('1pmData.csv', ',', 'header');

//   //conlose.log("hiiiiiiiiii") didnt work very well
//   // this code was suggested by google:
//   console.log("CSV loaded!");
//   console.log("Columns:", data.columns);
//   console.log("Number of rows:", data.getRowCount());

//   peopleSlider = createSlider(0, data.getRowCount() -1, 0, 1); // min, max, start, change 
//   peopleSlider.position(500,50);
//   peopleSlider.size(300); //changes how big the sider is
// }

// function draw() {
//   background(0);

//   // get selected row (csv) from slider
//   let rowIndex = peopleSlider.value();

//   // let selectedVolume = peopleSlider.value();
//   // let selectedVolume = Data.getNum(rowIndex, "number of people"); 
  
//   //(the sider selects the volume)
//   let selectedVolume = Number(data.getString(rowIndex, "volumeofpeople").trim());
//   if (isNaN(selectedVolume)) selectedVolume = 0;

//   if (people.length < selectedVolume) {
//   for (let i = people.length; i < selectedVolume; i++) { 
//     // if the number of people is lower than the selected volume add one (makes them the same value)
//     people.push(new Volume()); 
//     //brake down of: people.push(new volume()) - found online
//     //new volume calls on the class volume and it information
//     //people opens an "array"
//     //push add a new randomised cirles from the information in class volume to the opened array
//   }  
// } if (people.length > selectedVolume) {
//   people.length = selectedVolume;
// } //if the number of people is larger than the selected volume, make them the same

//   let currentTime = frameCount / 60;

//   for (let volume of people) {
//     volume.update(currentTime);
//     volume.display();
//   }
// }

// // what do the "people"/ cirles look like and how do they move:

// class Volume {
//   constructor() {
//     this.initialAngle = random(0, 360); //full circle (0,180) would be a half a circle
//     this.size = random(10, 15);
//     this.radius = random(120, width / 2); //where the "people" move with in the circle movement (120, space in the middle)
//     this.color = color(random(0, 255), random(0, 255), random(0, 255));
//     this.angularSpeed = random(2, 20); //controlls speed
//     this.direction = random([-1, 1]);
  
//   }

// update(time) {
//     //let angularSpeed = 10;  
  
//     //speed of each circles become random + the direction
//     let angle = this.initialAngle + this.angularSpeed *this.direction* time;
    
//     //let direction = this.initialAngle + this.direction * time;
    
//    // where the circle sits on the page
//     let centerX = width / 2;
//     let centerY = height / 2;

//     // Circular motion maths
//     this.posX = centerX + this.radius * 1 * cos(angle); //this effect the shape horizontally
//     this.posY = centerY + this.radius * 1 * sin(angle); //this effects the shape verticly
  
         
// }


//   display() {
//     fill(this.color);
//     noStroke();
//     ellipse(this.posX, this.posY, this.size);
//   }
// }




//Working code, 1pm csv data orbiting attractos ie x3 seating positions 


// let data;
// let data2;
// let data3;
// let distances = [];
// let index = 0;


// // Orbiting ellipses
// let angles = [];
// let angularSpeeds = [];


// // Trail history
// let trailHistory = [];
// const maxTrailLength = 100;


// // Static attractors
// let attractors = [];
// const baseRadius = 100; // base orbit radius

// async function setup() {
//   createCanvas(800, 800);
//   colorMode(HSB, 360, 100, 100, 255);
  
  
//   // Load CSV
//   data = await loadTable("1pmData.csv", ",", "header");

//   data2 = await loadTable("9amData.csv", ",", "header");

//   data3 = await loadTable("5pmData.csv", ",", "header");
  
  
  
//   for (let r = 0; r < data.getRowCount(); r++) {
//     let d = Number(data.getNum(r, "standing")) || 0;
//     distances.push(d);
//   }
  
//   // Static attractors (us x3 people)
//   attractors = [
//     createVector(width / 4, height / 2),
//     createVector(width / 2, height / 4),
//     createVector((3 * width) / 4, (3 * height) / 4)
//   ];
  
//   // Initialising orbits around x3 positions
//   for (let i = 0; i < 3; i++) {
//     angles[i] = random(TWO_PI);              // random starting angle
//     angularSpeeds[i] = random(0.01, 0.03);   // speed of orbit
//     trailHistory[i] = [];                     // trail array
//   }
//   frameRate(60);
// }



// function draw() {
//   background(0);
//   if (distances.length === 0) {
//     fill(255);
//     text("Loading data...", 20, 20);
//     return;
//   }

//   let d = distances[index];
//   let radiusOffset = map(d, 0, 976, -50, 150); // distance affects orbit radius
  
//   // Draw static attractors
//   fill(60, 80, 100); // yellow
//   noStroke();
  
//   for (let a of attractors) {
//     ellipse(a.x, a.y, 50, 50);
//   }
  
//   for (let i = 0; i < 3; i++) {
//     let target = attractors[i];
//     let r = baseRadius + radiusOffset; // radius influenced by CSV distance
    
    
//     // Compute orbit position
//     let x = target.x + r * cos(angles[i]);
//     let y = target.y + r * sin(angles[i]);
    
//     // Update angle for next frame
//     angles[i] += angularSpeeds[i];
    
//     // Add position to trail
//     trailHistory[i].push({
//       x: x,
//       y: y,
//       size: map(d, 0, 976, 20 + i * 10, 100 + i * 20)
//     });
    
//     if (trailHistory[i].length > maxTrailLength) trailHistory[i].shift();
    
//     // Draw trail
//     for (let j = 0; j < trailHistory[i].length; j++) {
//       let t = trailHistory[i][j];
//       let alpha = map(j, 0, trailHistory[i].length - 1, 0, 200);
//       let hue = (frameCount * 2 + i * 60 + j * 5) % 360;
//       fill(hue, 80, 100, alpha);
//       noStroke();
//       ellipse(t.x, t.y, t.size, t.size);
//     }
//   }
//   index++;
//   if (index >= distances.length) index = 0;
// }





//Using all 3 csv's 


// let dataFiles = ["1pmData.csv", "9amData.csv", "5pmData.csv"];
// let orbiters = []; // one per attractor
// let attractors = [];
// const baseRadius = 100;
// const maxTrailLength = 100;

// async function setup() {
//   createCanvas(800, 800);
//   colorMode(HSB, 360, 100, 100, 255);

//   // Static attractors
//   attractors = [
//     createVector(width / 4, height / 2),          // left
//     createVector(width / 2, height / 4),          // top
//     createVector((3 * width) / 4, (3 * height) / 4) // bottom-right
//   ];

//   // Load CSVs and store multiple columns
//   for (let i = 0; i < dataFiles.length; i++) {
//     let table = await loadTable(dataFiles[i], ",", "header");
//     let rows = [];
//     for (let r = 0; r < table.getRowCount(); r++) {
//       rows.push({
//         standing: Number(table.getNum(r, "standing")) || 0,
//         sitting1: Number(table.getNum(r, "sitting1")) || 0,
//         sitting2: Number(table.getNum(r, "sitting2")) || 0
//       });
//     }

//     orbiters.push({
//       distances: rows,  // each orbiter now has multiple properties per frame
//       index: 0,
//       angle: random(TWO_PI),
//       speed: random(0.01, 0.03),
//       trail: []
//     });
//   }

//   frameRate(60);
// }

// function draw() {
//   background(0);

//   // Draw attractors
//   fill(60, 80, 100);
//   noStroke();
//   for (let a of attractors) {
//     ellipse(a.x, a.y, 50, 50);
//   }

//   // Draw orbiters
//   for (let i = 0; i < orbiters.length; i++) {
//     let orb = orbiters[i];
//     let target = attractors[i]; // each orbiter has its assigned attractor
//     let row = orb.distances[orb.index];

//     // Map CSV columns to visual properties
//     let radiusOffset = map(row.standing, 0, 976, -50, 150); // orbit radius
//     let size = map(row.sitting1, 0, 100, 20, 80);            // ellipse size
//     let hueVal = map(row.sitting2, 0, 50, 0, 360);           // color hue

//     let r = baseRadius + radiusOffset;
//     let x = target.x + r * cos(orb.angle);
//     let y = target.y + r * sin(orb.angle);
//     orb.angle += orb.speed;

//     // Add position to trail
//     orb.trail.push({ x: x, y: y, size: size, hue: hueVal });
//     if (orb.trail.length > maxTrailLength) orb.trail.shift();

//     // Draw trail
//     for (let j = 0; j < orb.trail.length; j++) {
//       let t = orb.trail[j];
//       let alpha = map(j, 0, orb.trail.length - 1, 0, 200);
//       fill(t.hue, 80, 100, alpha);
//       noStroke();
//       ellipse(t.x, t.y, t.size, t.size);
//     }

//     // Update CSV index
//     orb.index++;
//     if (orb.index >= orb.distances.length) orb.index = 0;
//   }
// }



//too much going on, adding the sliders with the csv's 

// let dataFiles = ["9amData.csv", "1pmData.csv", "5pmData.csv"];
// let orbiters = []; // one per CSV
// let attractors = [];
// const baseRadius = 100;
// const maxTrailLength = 100;

// // Sliders for CSV influence
// let slider9am, slider1pm, slider5pm;

// async function setup() {
//   createCanvas(800, 800);
//   colorMode(HSB, 360, 100, 100, 255);

//   // Static attractors
//   attractors = [
//     createVector(width / 4, height / 2),          // left
//     createVector(width / 2, height / 4),          // top
//     createVector((3 * width) / 4, (3 * height) / 4) // bottom-right
//   ];

//   // Load CSVs and store multiple columns
//   for (let i = 0; i < dataFiles.length; i++) {
//     let table = await loadTable(dataFiles[i], ",", "header");
//     let rows = [];
//     for (let r = 0; r < table.getRowCount(); r++) {
//       rows.push({
//         standing: Number(table.getNum(r, "standing")) || 0,
//         sitting1: Number(table.getNum(r, "sitting1")) || 0,
//         sitting2: Number(table.getNum(r, "sitting2")) || 0
//       });
//     }

//     orbiters.push({
//       distances: rows,
//       index: 0,
//       angle: random(TWO_PI),
//       speed: random(0.01, 0.03),
//       trail: []
//     });
//   }

//   // Create sliders
//   slider9am = createSlider(0, 1, 1, 0.01);
//   slider1pm = createSlider(0, 1, 1, 0.01);
//   slider5pm = createSlider(0, 1, 1, 0.01);

//   slider9am.position(20, 20);
//   slider1pm.position(20, 50);
//   slider5pm.position(20, 80);

//   frameRate(60);
// }

// function draw() {
//   background(0);

//   // Draw attractors
//   fill(60, 80, 100);
//   noStroke();
//   for (let a of attractors) {
//     ellipse(a.x, a.y, 50, 50);
//   }

//   // // Display slider labels
//   // fill(255);
//   // textSize(14);
//   // text("9am influence", slider9am.x * 1.5 + slider9am.width, 35);
//   // text("1pm influence", slider1pm.x * 1.5 + slider1pm.width, 65);
//   // text("5pm influence", slider5pm.x * 1.5 + slider5pm.width, 95);

//   // Calculate combined CSV influence for this frame
//   let row9am = orbiters[0].distances[orbiters[0].index];
//   let row1pm = orbiters[1].distances[orbiters[1].index];
//   let row5pm = orbiters[2].distances[orbiters[2].index];

//   let standing = row9am.standing * slider9am.value() +
//                  row1pm.standing * slider1pm.value() +
//                  row5pm.standing * slider5pm.value();

//   let sitting1 = row9am.sitting1 * slider9am.value() +
//                  row1pm.sitting1 * slider1pm.value() +
//                  row5pm.sitting1 * slider5pm.value();

//   let sitting2 = row9am.sitting2 * slider9am.value() +
//                  row1pm.sitting2 * slider1pm.value() +
//                   row5pm.sitting2 * slider5pm.value();

//   // Map to visual properties
//   let radiusOffset = map(Number(standing) || 0, 0, 976, -50, 150);
//   let size = map(Number(sitting1) || 0, 0, 100, 20, 80);
//   let hueVal = map(Number(sitting2) || 0, 0, 50, 0, 360);

//   // Update and draw each orbiter
//   for (let i = 0; i < orbiters.length; i++) {
//     let orb = orbiters[i];
//     let target = attractors[i];
//     let r = baseRadius + radiusOffset;
//     let x = target.x + r * cos(orb.angle);
//     let y = target.y + r * sin(orb.angle);
//     orb.angle += orb.speed;

//     // Push to trail with numeric safety
//     orb.trail.push({
//       x: isNaN(x) ? target.x : x,
//       y: isNaN(y) ? target.y : y,
//       size: isNaN(size) ? 20 : size,
//       hue: isNaN(hueVal) ? 0 : hueVal
//     });

//     if (orb.trail.length > maxTrailLength) orb.trail.shift();

//     // Draw trail
//     for (let j = 0; j < orb.trail.length; j++) {
//       let t = orb.trail[j];
//       let alpha = map(j, 0, orb.trail.length - 1, 0, 200);
//       fill(t.hue, 80, 100, alpha);
//       noStroke();
//       ellipse(t.x, t.y, t.size, t.size);
//     }

//     // Update CSV index
//     orb.index++;
//     if (orb.index >= orb.distances.length) orb.index = 0;
//   }
// }




//changed the scale but sill things to iron out

// let dataFiles = ["9amData.csv", "1pmData.csv", "5pmData.csv"];
// let orbiters = []; // one per CSV
// let attractors = [];
// const baseRadius = 100;
// const maxTrailLength = 100;

// // Sliders for CSV influence
// let slider9am, slider1pm, slider5pm;

// async function setup() {
//   createCanvas(800, 800);
//   colorMode(HSB, 360, 100, 100, 255);

//   // Static attractors
//   attractors = [
//     createVector(width / 2, height / 4),          // Top (standing)
//     createVector(width / 4, 3 * height / 4),      // Bottom-left (sitting1)
//     createVector((3 * width) / 4, 3 * height / 4) // Bottom-right (sitting2)
//   ];

//   // Load CSVs and store multiple columns
//   for (let i = 0; i < dataFiles.length; i++) {
//     let table = await loadTable(dataFiles[i], ",", "header");
//     let rows = [];
//     for (let r = 0; r < table.getRowCount(); r++) {
//       rows.push({
//         standing: Number(table.getNum(r, "standing")) || 0,
//         sitting1: Number(table.getNum(r, "sitting1")) || 0,
//         sitting2: Number(table.getNum(r, "sitting2")) || 0
//       });
//     }

//     orbiters.push({
//       distances: rows,
//       index: 0,
//       angle: random(TWO_PI),
//       speed: random(0.01, 0.03),
//       trail: []
//     });
//   }

//   // Create sliders
//   slider9am = createSlider(0, 1, 1, 0.01);
//   slider1pm = createSlider(0, 1, 1, 0.01);
//   slider5pm = createSlider(0, 1, 1, 0.01);

//   slider9am.position(20, 20);
//   slider1pm.position(20, 50);
//   slider5pm.position(20, 80);

//   frameRate(60);
// }

// function draw() {
//   background(0);

//   // Draw attractors
//   fill(60, 80, 100);
//   noStroke();
//   for (let a of attractors) {
//     ellipse(a.x, a.y, 50, 50);
//   }

//   // Display slider labels
//   fill(255);
//   textSize(14);
//   text("9am influence", slider9am.x * 1.5 + slider9am.width, 35);
//   text("1pm influence", slider1pm.x * 1.5 + slider1pm.width, 65);
//   text("5pm influence", slider5pm.x * 1.5 + slider5pm.width, 95);

//   // For each orbiter/CSV, apply the relevant column to the relevant attractor
//   let columns = ["standing", "sitting1", "sitting2"];
//   let sliders = [slider9am, slider1pm, slider5pm];

//   for (let i = 0; i < orbiters.length; i++) {
//     let orb = orbiters[i];
//     let targetIndex = i; // top, bottom-left, bottom-right
//     let target = attractors[targetIndex];
//     let row = orb.distances[orb.index];
//     let sliderValue = sliders[i].value();

//     // Pick the correct column for this orbiter
//     let val = Number(row[columns[targetIndex]]) * sliderValue;


//     // Map value to visual properties
//     let radiusOffset = map(val, 0, 976, -50, 150);
//     let size = 40;
//     let hueVal = map(val, 0, 50, 0, 360);

//     let r = baseRadius + radiusOffset;
//     let x = target.x + r * cos(orb.angle);
//     let y = target.y + r * sin(orb.angle);
//     orb.angle += orb.speed;

//     // Add to trail
//     orb.trail.push({
//       x: isNaN(x) ? target.x : x,
//       y: isNaN(y) ? target.y : y,
//       size: isNaN(size) ? 20 : size,
//       hue: isNaN(hueVal) ? 0 : hueVal
//     });
//     if (orb.trail.length > maxTrailLength) orb.trail.shift();

//        if (sliderValue > 0) {
//     orb.angle += orb.speed;
//     // update trail and draw
// }

//     // Draw trail
//     for (let j = 0; j < orb.trail.length; j++) {
//       let t = orb.trail[j];
//       let alpha = map(j, 0, orb.trail.length - 1, 0, 200);
//       fill(t.hue, 80, 100, alpha);
//       noStroke();
//       ellipse(t.x, t.y, t.size, t.size);
//     }

//     // Update CSV index
//     orb.index++;
//     if (orb.index >= orb.distances.length) orb.index = 0;
//   }
// }





//Sill not working data doesn't seem to be working


// let dataFiles = ["9amData.csv", "1pmData.csv", "5pmData.csv"];

// // 9 orbiters total (3 for each CSV)
// let orbiters = [];

// let attractors = [];
// const baseRadius = 100;
// const maxTrailLength = 100;

// // Sliders
// let slider9am, slider1pm, slider5pm;

// async function setup() {
//   createCanvas(800, 800);
//   colorMode(HSB, 360, 100, 100, 255);

//   // Standing (top), Sitting1 (bottom-left), Sitting2 (bottom-right)
//   attractors = [
//     createVector(width / 2, height / 4),
//     createVector(width / 4, 3 * height / 4),
//     createVector((3 * width) / 4, 3 * height / 4)
//   ];

//   // Load each CSV and create 3 orbiters per file
//   for (let f = 0; f < dataFiles.length; f++) {
//     let table = await loadTable(dataFiles[f], ",", "header");

//     let rows = [];
//     for (let r = 0; r < table.getRowCount(); r++) {
//       rows.push({
//         standing: Number(table.getNum(r, "standing")) || 0,
//         sitting1: Number(table.getNum(r, "sitting1")) || 0,
//         sitting2: Number(table.getNum(r, "sitting2")) || 0
//       });
//     }

//     ["standing", "sitting1", "sitting2"].forEach((colName, index) => {
//       orbiters.push({
//         csvIndex: f,
//         column: colName,
//         attractorIndex: index,
//         distances: rows,
//         angle: random(TWO_PI),
//         speed: random(0.01, 0.03),
//         trail: []
//       });
//     });
//   }

//   slider9am = createSlider(0, 1, 0, 0.001).position(20, 20);
//   slider1pm = createSlider(0, 1, 0, 0.001).position(20, 50);
//   slider5pm = createSlider(0, 1, 0, 0.001).position(20, 80);

//   frameRate(60);
// }

// function draw() {
//   background(0);

//   // Draw attractors
//   fill(60, 80, 100);
//   noStroke();
//   for (let a of attractors) ellipse(a.x, a.y, 50, 50);

//   // Slider labels
//   fill(255);
//   textSize(14);
//   text("9am", 160, 35);
//   text("1pm", 160, 65);
//   text("5pm", 160, 95);

//   let sliders = [slider9am, slider1pm, slider5pm];

//   for (let orb of orbiters) {
//     let sliderVal = sliders[orb.csvIndex].value();
//     let totalRows = orb.distances.length;

//     let rowIndex = floor(sliderVal * (totalRows - 1));
//     let row = orb.distances[rowIndex];
//     let val = row[orb.column];

//     let target = attractors[orb.attractorIndex];

//     // If value is zero → SKIP drawing entirely
//     if (val === 0) {
//       orb.trail = []; // clear trail so ghost doesn't remain
//       continue;
//     }

//     // Distance ONLY from CSV
//     let r = map(val, 0, 1000, 0, 200);

//     // Orbital position
//     let x = target.x + r * cos(orb.angle);
//     let y = target.y + r * sin(orb.angle);

//     // Update orbit angle
//     orb.angle += orb.speed;

//     // Add trail point
//     orb.trail.push({
//       x,
//       y,
//       size: 20,
//       hue: map(val, 0, 1000, 0, 360)
//     });

//     if (orb.trail.length > maxTrailLength) orb.trail.shift();

//     // Draw trail
//     for (let j = 0; j < orb.trail.length; j++) {
//       let t = orb.trail[j];
//       let alpha = map(j, 0, orb.trail.length - 1, 0, 200);
//       fill(t.hue, 80, 100, alpha);
//       ellipse(t.x, t.y, t.size, t.size);
//     }
//   }
// }



//ignoring sll values above 900, remapping 0 to 300, changing orbit from center of attractor to circumference 


let dataFiles = ["9amData.csv", "1pmData.csv", "5pmData.csv"];
let orbiters = [];
let attractors = [];
const attractorDiameter = 50;   // diameter of attractor circles
const maxTrailLength = 100;
let slider9am, slider1pm, slider5pm;
let peopleSlider9am, peopleSlider1pm, peopleSlider5pm;

async function setup() {
  createCanvas(800, 800);
  colorMode(HSB, 360, 100, 100, 255);
  angleMode(DEGREES); //allows the code to read angles in degrees instead of radians which is the defult

  // Define attractor positions
  attractors = [
    createVector(width / 2, height / 4),          // standing (top)
    createVector(width / 4, 3 * height / 4),      // sitting1 (bottom-left)
    createVector((3 * width) / 4, 3 * height / 4) // sitting2 (bottom-right)
  ];

  // Load CSVs and create orbiters
  for (let f = 0; f < dataFiles.length; f++) {
    let table = await loadTable(dataFiles[f], ",", "header");
    let rows = [];
    for (let r = 0; r < table.getRowCount(); r++) {
      rows.push({
        standing: Number(table.getNum(r, "standing")) || 0,
        sitting1: Number(table.getNum(r, "sitting1")) || 0,
        sitting2: Number(table.getNum(r, "sitting2")) || 0
      });
    }

    // Create one orbiter per column
    ["standing", "sitting1", "sitting2"].forEach((colName, index) => {
      orbiters.push({
        csvIndex: f,
        column: colName,
        attractorIndex: index,
        distances: rows,
        angle: random(TWO_PI),
        speed: random(0.01, 0.03),
        trail: []
      });
    });
  }

  // Create sliders
  slider9am = createSlider(0, 1, 0, 0.001).position(300, 280);
  slider1pm = createSlider(0, 1, 0, 0.001).position(300, 320);
  slider5pm = createSlider(0, 1, 0, 0.001).position(300, 350);

  frameRate(60);
}

function draw() {
  background(0);

  // Draw attractors
  fill(60, 80, 100);
  noStroke();
  for (let a of attractors) ellipse(a.x, a.y, attractorDiameter, attractorDiameter);


//9am train 09:13 - 09:26
    let m9 = slider9am.value();
    let min9 = floor(13 + m9 * 13); // floor takes of decimal point 
    let mm9 = nf(min9, 2);

    let m1 = slider1pm.value();
    let min1 = floor(13 + m1 * 13);
    let mm1 = nf(min1, 2);
  
    let m5 = slider5pm.value();
    let min5 = floor(13 + m5 * 13);
    let mm5 = nf(min5, 2);

    fill(100);

  // Display time labels
  text("9:13 AM:  " + "9:" + mm9 + " AM", 10, 40);
  text("1:13 PM:  " + "1:" + mm1 +   " PM", 10, 70);
  text("5:13 PM:  " + "5:" + mm5 +   " PM", 10, 100);

  let sliders = [slider9am, slider1pm, slider5pm];
  let attractorRadius = attractorDiameter / 2;

  for (let orb of orbiters) {
    let sliderVal = sliders[orb.csvIndex].value();
    let totalRows = orb.distances.length;
    let rowIndex = floor(sliderVal * (totalRows - 1));
    let row = orb.distances[rowIndex];

    let val = row[orb.column];

    // Ignore 900+ values as too big of a range 
    if (val >= 900) val = 0;

    let target = attractors[orb.attractorIndex];

    // If value = 0, skip drawing
    if (val === 0) {
      orb.trail = [];
      continue;
    }

    // Radius scaled to 0–300 for visibility
    let maxRadius = 300;
    let r = map(val, 0, 900, 0, maxRadius);

    // Orbit around the edge of the attractor circle
    let x = target.x + (r + attractorRadius) * cos(orb.angle);
    let y = target.y + (r + attractorRadius) * sin(orb.angle);

    orb.angle += orb.speed;

    orb.trail.push({
      x,
      y,
      size: 20,
      hue: map(val, 0, 900, 0, 360)
    });

    if (orb.trail.length > maxTrailLength) orb.trail.shift();

    // Draw trail
    for (let j = 0; j < orb.trail.length; j++) {
      let t = orb.trail[j];
      let alpha = map(j, 0, orb.trail.length - 1, 0, 200);
      fill(t.hue, 80, 100, alpha);
      ellipse(t.x, t.y, t.size, t.size);
    }
  }
}




// let people9am = [];
// let data9am;
// let peopleSlider9am;
// let people1pm = [];
// let data1pm;
// let peopleSlider1pm;
// let people5pm = [];
// let data5pm;
// let peopleSlider5pm;


// async function setup() {
//   createCanvas(600, 800);
//   angleMode(DEGREES); //allows the code to read angles in degrees instead of radians which is the defult
  
  
//   //data = loadTable(url, ',', 'header');
//   data9am = await loadTable('9amData.csv', ',', 'header');
//   data1pm = await loadTable('1pmData.csv', ',', 'header')
//   data5pm = await loadTable('5pmData.csv', ',', 'header')
//   //conlose.log("hiiiiiiiiii") didnt work very well
  
  
//   // this code was suggested by google:
//   console.log("CSV loaded!");
//   console.log("Columns:", data9am.columns);
//   console.log("Number of rows:", data9am.getRowCount());
//   console.log("Columns:", data1pm.columns);
//   console.log("Number of rows:", data1pm.getRowCount());
//   console.log("Columns:", data5pm.columns);
//   console.log("Number of rows:", data5pm.getRowCount());
  
//   peopleSlider9am = createSlider(0, data9am.getRowCount() -1, 0, 1); // min, max, start, change
//   peopleSlider9am.position(500,50);
//   peopleSlider9am.size(300); //changes how big the sider is
//   peopleSlider1pm = createSlider(0, data1pm.getRowCount() -1, 0, 1);
//   peopleSlider1pm.position(500,100);
//   peopleSlider1pm.size(300);
//   peopleSlider5pm = createSlider(0, data5pm.getRowCount() -1, 0, 1);
//   peopleSlider5pm.position(500,150);
//   peopleSlider5pm.size(300);
// }


// function draw() {
//   background(0);
//   // get selected row (csv) from slider
//   let rowIndex9am = peopleSlider9am.value();
//   let rowIndex1pm = peopleSlider1pm.value();
//   let rowIndex5pm = peopleSlider5pm.value();
//   // let selectedVolume = peopleSlider.value();
//   // let selectedVolume = Data.getNum(rowIndex, "number of people");
//   //(the sider selects the volume)
  
  
//   let selectedVolume9am = Number(data9am.getString(rowIndex9am, "volumeofpeople").trim());
//   if (isNaN(selectedVolume9am)) selectedVolume9am = 0;
  
//   let selectedVolume1pm = Number(data1pm.getString(rowIndex1pm, "volumeofpeople").trim());
//   if (isNaN(selectedVolume1pm)) selectedVolume1pm = 0;
  
//   let selectedVolume5pm = Number(data5pm.getString(rowIndex5pm, "volumeofpeople").trim());
//   if (isNaN(selectedVolume5pm)) selectedVolume5pm = 0;
//   if (people9am.length < selectedVolume9am) {
//    for (let i = people9am.length; i < selectedVolume9am; i++) {
//     // if the number of people is lower than the selected volume add one (makes them the same value)
//    people9am.push(new Volume()); }
//     //brake down of: people.push(new volume()) - found online
//     //new volume calls on the class volume and it information
//     //people opens an "array"
//     //push add a new randomised cirles from the information in class volume to the opened array
//   }
  
  
//   if (people1pm.length < selectedVolume1pm) {
//    for (let i = people1pm.length; i < selectedVolume1pm; i++) {
//    people1pm.push(new Volume()); } }
  
//    if (people5pm.length < selectedVolume5pm) {
//    for (let i = people5pm.length; i < selectedVolume5pm; i++) {
//    people5pm.push(new Volume()); } }
  
//    if (people9am.length > selectedVolume9am) {
//    people9am.length = selectedVolume9am;}
//   //if the number of people is larger than the selected volume, make them the same
  
//   if (people1pm.length > selectedVolume1pm) {
//    people1pm.length = selectedVolume1pm;}
  
//    if (people5pm.length > selectedVolume5pm) {
//    people5pm.length = selectedVolume5pm;}
//   let currentTime = frameCount / 60;
  
//   for (let volume of people9am) {
//     volume.update(currentTime);
//     volume.display(); }
//     for (let volume of people1pm) {
//     volume.update(currentTime);
//     volume.display(); }
//     for (let volume of people5pm) {
//     volume.update(currentTime);
//     volume.display(); }
// }
// // what do the "people"/ cirles look like and how do they move:
// class Volume {
//   constructor() {
//     this.initialAngle = random(0, 360); //full circle (0,180) would be a half a circle
//     this.size = random(10, 15);
//     this.radius = random(120, width / 2); //where the "people" move with in the circle movement (120, space in the middle)
//     this.color = color(random(0, 255), random(0, 255), random(0, 255));
//     this.angularSpeed = random(2, 20); //controlls speed
//     this.direction = random([-1, 1]);
//   }
// update(time) {
//     //let angularSpeed = 10;
//     //speed of each circles become random + the direction
//     let angle = this.initialAngle + this.angularSpeed *this.direction* time;
//     //let direction = this.initialAngle + this.direction * time;
//    // where the circle sits on the page
//     let centerX = width / 2;
//     let centerY = height / 2;
//     // Circular motion maths
//     this.posX = centerX + this.radius * 1 * cos(angle); //this effect the shape horizontally
//     this.posY = centerY + this.radius * 1 * sin(angle); //this effects the shape verticly
// }
//   display() {
//     fill(this.color);
//     noStroke();
//     ellipse(this.posX, this.posY, this.size);
//   }
// }