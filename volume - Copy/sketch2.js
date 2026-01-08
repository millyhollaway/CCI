// //ignoring sll values above 900, remapping 0 to 300, changing orbit from center of attractor to circumference 


// let dataFiles = ["9amData.csv", "1pmData.csv", "5pmData.csv"];
// let orbiters = [];
// let attractors = [];

// const attractorDiameter = 50;   // diameter of attractor circles
// const maxTrailLength = 100;

// let slider9am, slider1pm, slider5pm;
// let peopleSlider9am, peopleSlider1pm, peopleSlider5pm;
// let data9am, data1pm, data5pm;
// let people9am = [], people1pm = [], people5pm = [];


// async function setup() {
//   createCanvas(800, 800);
//   colorMode(HSB, 360, 100, 100, 255);
//   angleMode(DEGREES); //allows the code to read angles in degrees instead of radians which is the defult

//   // Define attractor positions
//   attractors = [
//     createVector(width / 2, height / 4),          // standing (top)
//     createVector(width / 4, 3 * height / 4),      // sitting1 (bottom-left)
//     createVector((3 * width) / 4, 3 * height / 4) // sitting2 (bottom-right)
//   ];

//   // Load CSVs and create orbiters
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

//     // Create one orbiter per column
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

//   // Create sliders
//   slider9am = createSlider(0, 1, 0, 0.001).position(300, 280);
//   slider1pm = createSlider(0, 1, 0, 0.001).position(300, 320);
//   slider5pm = createSlider(0, 1, 0, 0.001).position(300, 350);

//   peopleSlider9am = slider9am (0,1,0, data9am.getRowCount() -1, 0, 1); //LOLA 
//   peopleSlider1pm = slider1pm(0,1,0, data1pm.getRowCount() -1, 0, 1);
//   peopleSlider5pm = slider5pm(0,1,0, data5pm.getRowCount() -1, 0, 1);

//   console.log((0,1,0, data9am.getRowCount() -1, 0, 1));


//   //peopleSlider9am = createSlider(0, data9am.getRowCount() -1, 0, 1); // min, max, start, change
// //   peopleSlider9am.position(500,50);
// //   peopleSlider9am.size(300); //changes how big the sider is
// //   peopleSlider1pm = createSlider(0, data1pm.getRowCount() -1, 0, 1);
// //   peopleSlider1pm.position(500,100);
// //   peopleSlider1pm.size(300);
// //   peopleSlider5pm = createSlider(0, data5pm.getRowCount() -1, 0, 1);
// //   peopleSlider5pm.position(500,150);
// //   peopleSlider5pm.size(300);


//   frameRate(60);
// }

// function draw() {
//   background(0);

//   // Draw attractors
//   fill(60, 80, 100);
//   noStroke();
//   for (let a of attractors) ellipse(a.x, a.y, attractorDiameter, attractorDiameter);


//   //get selected row (csv) from slider  //LOLA
//   let rowIndex9am = peopleSlider9am.value();
//   let rowIndex1pm = peopleSlider1pm.value();
//   let rowIndex5pm = peopleSlider5pm.value();


// //9am train 09:13 - 09:26
//     let m9 = slider9am.value();
//     let min9 = floor(13 + m9 * 13); // floor takes of decimal point 
//     let mm9 = nf(min9, 2);

//     let m1 = slider1pm.value();
//     let min1 = floor(13 + m1 * 13);
//     let mm1 = nf(min1, 2);
  
//     let m5 = slider5pm.value();
//     let min5 = floor(13 + m5 * 13);
//     let mm5 = nf(min5, 2);

//     fill(100);

//   // Display time labels
//   text("9:13 AM:  " + "9:" + mm9 + " AM", 10, 40);
//   text("1:13 PM:  " + "1:" + mm1 +   " PM", 10, 70);
//   text("5:13 PM:  " + "5:" + mm5 +   " PM", 10, 100);

//   let sliders = [slider9am, slider1pm, slider5pm];
//   let attractorRadius = attractorDiameter / 2;

//   for (let orb of orbiters) {
//     let sliderVal = sliders[orb.csvIndex].value();
//     let totalRows = orb.distances.length;
//     let rowIndex = floor(sliderVal * (totalRows - 1));
//     let row = orb.distances[rowIndex];

//     let val = row[orb.column];

//     // Ignore 900+ values as too big of a range 
//     if (val >= 900) val = 0;

//     let target = attractors[orb.attractorIndex];

//     // If value = 0, skip drawing
//     if (val === 0) {
//       orb.trail = [];
//       continue;
//     }

//     // Radius scaled to 0–300 for visibility
//     let maxRadius = 300;
//     let r = map(val, 0, 900, 0, maxRadius);

//     // Orbit around the edge of the attractor circle
//     let x = target.x + (r + attractorRadius) * cos(orb.angle);
//     let y = target.y + (r + attractorRadius) * sin(orb.angle);

//     orb.angle += orb.speed;

//     orb.trail.push({
//       x,
//       y,
//       size: 20,
//       hue: map(val, 0, 900, 0, 360)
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



//lola code background number of people


let people9am = [];
let data9am;
let peopleSlider9am;
let people1pm = [];
let data1pm;
let peopleSlider1pm;
let people5pm = [];
let data5pm;
let peopleSlider5pm;


async function setup() {
  createCanvas(600, 800);
  angleMode(DEGREES); //allows the code to read angles in degrees instead of radians which is the defult
  
  
  //data = loadTable(url, ',', 'header');
  data9am = await loadTable('9amData.csv', ',', 'header');
  data1pm = await loadTable('1pmData.csv', ',', 'header')
  data5pm = await loadTable('5pmData.csv', ',', 'header')
  //conlose.log("hiiiiiiiiii") didnt work very well
  
  
  // this code was suggested by google:
  console.log("CSV loaded!");
  console.log("Columns:", data9am.columns);
  console.log("Number of rows:", data9am.getRowCount());
  console.log("Columns:", data1pm.columns);
  console.log("Number of rows:", data1pm.getRowCount());
  console.log("Columns:", data5pm.columns);
  console.log("Number of rows:", data5pm.getRowCount());
  
  peopleSlider9am = createSlider(0, data9am.getRowCount() -1, 0, 1); // min, max, start, change
  peopleSlider9am.position(500,50);
  peopleSlider9am.size(300); //changes how big the sider is
  peopleSlider1pm = createSlider(0, data1pm.getRowCount() -1, 0, 1);
  peopleSlider1pm.position(500,100);
  peopleSlider1pm.size(300);
  peopleSlider5pm = createSlider(0, data5pm.getRowCount() -1, 0, 1);
  peopleSlider5pm.position(500,150);
  peopleSlider5pm.size(300);
}


function draw() {
  background(0);
  // get selected row (csv) from slider
  let rowIndex9am = peopleSlider9am.value();
  let rowIndex1pm = peopleSlider1pm.value();
  let rowIndex5pm = peopleSlider5pm.value();
  // let selectedVolume = peopleSlider.value();
  // let selectedVolume = Data.getNum(rowIndex, "number of people");
  //(the sider selects the volume)
  
  
  let selectedVolume9am = Number(data9am.getString(rowIndex9am, "volumeofpeople").trim());
  if (isNaN(selectedVolume9am)) selectedVolume9am = 0;
  
  let selectedVolume1pm = Number(data1pm.getString(rowIndex1pm, "volumeofpeople").trim());
  if (isNaN(selectedVolume1pm)) selectedVolume1pm = 0;
  
  let selectedVolume5pm = Number(data5pm.getString(rowIndex5pm, "volumeofpeople").trim());
  if (isNaN(selectedVolume5pm)) selectedVolume5pm = 0;
  if (people9am.length < selectedVolume9am) {
   for (let i = people9am.length; i < selectedVolume9am; i++) {
    // if the number of people is lower than the selected volume add one (makes them the same value)
   people9am.push(new Volume()); }
    //brake down of: people.push(new volume()) - found online
    //new volume calls on the class volume and it information
    //people opens an "array"
    //push add a new randomised cirles from the information in class volume to the opened array
  }
  
  
  if (people1pm.length < selectedVolume1pm) {
   for (let i = people1pm.length; i < selectedVolume1pm; i++) {
   people1pm.push(new Volume()); } }
  
   if (people5pm.length < selectedVolume5pm) {
   for (let i = people5pm.length; i < selectedVolume5pm; i++) {
   people5pm.push(new Volume()); } }
  
   if (people9am.length > selectedVolume9am) {
   people9am.length = selectedVolume9am;}
  //if the number of people is larger than the selected volume, make them the same
  
  if (people1pm.length > selectedVolume1pm) {
   people1pm.length = selectedVolume1pm;}
  
   if (people5pm.length > selectedVolume5pm) {
   people5pm.length = selectedVolume5pm;}
  let currentTime = frameCount / 60;
  
  for (let volume of people9am) {
    volume.update(currentTime);
    volume.display(); }
    for (let volume of people1pm) {
    volume.update(currentTime);
    volume.display(); }
    for (let volume of people5pm) {
    volume.update(currentTime);
    volume.display(); }
}
// what do the "people"/ cirles look like and how do they move:
class Volume {
  constructor() {
    this.initialAngle = random(0, 360); //full circle (0,180) would be a half a circle
    this.size = random(10, 15);
    this.radius = random(120, width / 2); //where the "people" move with in the circle movement (120, space in the middle)
    this.color = color(random(0, 255), random(0, 255), random(0, 255));
    this.angularSpeed = random(2, 20); //controlls speed
    this.direction = random([-1, 1]);
  }
update(time) {
    //let angularSpeed = 10;
    //speed of each circles become random + the direction
    let angle = this.initialAngle + this.angularSpeed *this.direction* time;
    //let direction = this.initialAngle + this.direction * time;
   // where the circle sits on the page
    let centerX = width / 2;
    let centerY = height / 2;
    // Circular motion maths
    this.posX = centerX + this.radius * 1 * cos(angle); //this effect the shape horizontally
    this.posY = centerY + this.radius * 1 * sin(angle); //this effects the shape verticly
}
  display() {
    fill(this.color);
    noStroke();
    ellipse(this.posX, this.posY, this.size);
  }
}












//ignoring sll values above 900, remapping 0 to 300, changing orbit from center of attractor to circumference 


// let dataFiles = ["9amData.csv", "1pmData.csv", "5pmData.csv"];
// let orbiters = [];
// let attractors = [];

// const attractorDiameter = 50;   // diameter of attractor circles
// const maxTrailLength = 100;

// let slider9am, slider1pm, slider5pm;
// let peopleSlider9am, peopleSlider1pm, peopleSlider5pm;
// let data9am, data1pm, data5pm;
// let people9am = [], people1pm = [], people5pm = [];


// async function setup() {
//   createCanvas(800, 800);
//   colorMode(HSB, 360, 100, 100, 255);
//   angleMode(DEGREES); //allows the code to read angles in degrees instead of radians which is the defult

//   // Define attractor positions
//   attractors = [
//     createVector(width / 2, height / 4),          // standing (top)
//     createVector(width / 4, 3 * height / 4),      // sitting1 (bottom-left)
//     createVector((3 * width) / 4, 3 * height / 4) // sitting2 (bottom-right)
//   ];

//   // Load CSVs and create orbiters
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

//     // Create one orbiter per column
//     ["standing", "sitting1", "sitting2"].forEach((colName, index) => {
//       orbiters.push({
//         csvIndex: f,
//         column: colName,
//         attractorIndex: index,
//         distances: rows,
//         angle: random(360), //changed to degreese
//         speed: random(0.5, 2), //change speed measurements from radians to degrees. degrees = radians  * (180/PI). 0.01 x 180/3.14 = 0.57  0.03 x 180/3.14 = 1.72
//         trail: []
//       });
//     });
//   }

//   // Create sliders
//   slider9am = createSlider(0, 1, 0, 0.001).position(300, 280);
//   slider1pm = createSlider(0, 1, 0, 0.001).position(300, 320);
//   slider5pm = createSlider(0, 1, 0, 0.001).position(300, 350);


//   frameRate(60);
// }

// function draw() {
//   background(0);

//   // Draw attractors
//   fill(60, 80, 100);
//   noStroke();
//   for (let a of attractors) ellipse(a.x, a.y, attractorDiameter, attractorDiameter);



// //9am train 09:13 - 09:26
//     let m9 = slider9am.value();
//     let min9 = floor(13 + m9 * 13); // floor takes of decimal point 
//     let mm9 = nf(min9, 2);

//     let m1 = slider1pm.value();
//     let min1 = floor(13 + m1 * 13);
//     let mm1 = nf(min1, 2);
  
//     let m5 = slider5pm.value();
//     let min5 = floor(13 + m5 * 13);
//     let mm5 = nf(min5, 2);

//     fill(100);

//   // Display time labels
//   text("9:13 AM:  " + "9:" + mm9 + " AM", 10, 40);
//   text("1:13 PM:  " + "1:" + mm1 +   " PM", 10, 70);
//   text("5:13 PM:  " + "5:" + mm5 +   " PM", 10, 100);

//   let sliders = [slider9am, slider1pm, slider5pm];
//   let attractorRadius = attractorDiameter / 2;

//   for (let orb of orbiters) {
//     let sliderVal = sliders[orb.csvIndex].value();
//     let totalRows = orb.distances.length;
//     let rowIndex = floor(sliderVal * (totalRows - 1));
//     let row = orb.distances[rowIndex];

//     let val = row[orb.column];

//     // Ignore 900+ values as too big of a range 
//     if (val >= 900) val = 0;

//     let target = attractors[orb.attractorIndex];

//     // If value = 0, skip drawing
//     if (val === 0) {
//       orb.trail = [];
//       continue;
//     }

//     // Radius scaled to 0–300 for visibility
//     let maxRadius = 300;
//     let r = map(val, 0, 900, 0, maxRadius);

//     // Orbit around the edge of the attractor circle
//     let x = target.x + (r + attractorRadius) * cos(orb.angle);
//     let y = target.y + (r + attractorRadius) * sin(orb.angle);

//     orb.angle += orb.speed;

//     orb.trail.push({
//       x,
//       y,
//       size: 20,
//       hue: map(val, 0, 900, 0, 360)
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







//Lola and Milly Combined Sketch 

// let dataFiles = ["9amData.csv", "1pmData.csv", "5pmData.csv"];

// let orbiters = [];
// let attractors = [];
// const attractorDiameter = 50;
// const maxTrailLength = 100;

// let people9am = [], people1pm = [], people5pm = [];
// let data9am, data1pm, data5pm;

// let slider9am, slider1pm, slider5pm;


// async function setup() {
//   createCanvas(900, 900);
//   colorMode(HSB, 360, 150, 100, 255); //hue, saturation, brightness 
//   angleMode(DEGREES); //changed eveything from radions in milly's sketch to degrees to be compatible 

  
//   data9am = await loadTable('9amData.csv', ',', 'header');
//   data1pm = await loadTable('1pmData.csv', ',', 'header');
//   data5pm = await loadTable('5pmData.csv', ',', 'header');


//   console.log("9AM rows:", data9am.getRowCount());
//   console.log("1PM rows:", data1pm.getRowCount());
//   console.log("5PM rows:", data5pm.getRowCount());

  
//   slider9am = createSlider(0, 1, 0, 0.001).position(20, 820).size(300); //x3 sliders which influence volume of people time, standing, sitting1 , sitting2 columns 
//   slider1pm = createSlider(0, 1, 0, 0.001).position(20, 860).size(300); //create slider values min, max, default value, step spacing between each value
//   slider5pm = createSlider(0, 1, 0, 0.001).position(20, 900).size(300);

  
//   //Attractors = Our positions on the train 
//   attractors = [
//     createVector(width / 2.3, height / 4),      //vector has magnitude and sirection  
//     createVector(width / 4, 3 * height / 5),      //values change position
//     createVector((3 * width) / 4, 3 * height / 4)
//   ];

  
//   for (let f = 0; f < dataFiles.length; f++) { 
//     let table = [data9am, data1pm, data5pm][f];

//     let rows = [];
//     for (let r = 0; r < table.getRowCount(); r++) {
//       rows.push({
//         standing: Number(table.getNum(r, "standing")) || 0,
//         sitting1: Number(table.getNum(r, "sitting1")) || 0,
//         sitting2: Number(table.getNum(r, "sitting2")) || 0
//       });
//     }

//     ["standing", "sitting1", "sitting2"].forEach((colName, index) => { //index = 0 based position in an array 
//       orbiters.push({
//         csvIndex: f,
//         column: colName,
//         attractorIndex: index,
//         distances: rows,
//         angle: random(360), //changed to degreese from 2 PI
//         speed: random(0.5, 2), //change speed measurements from radians to degrees. degrees = radians  * (180/PI). 0.01 x 180/3.14 = 0.57  0.03 x 180/3.14 = 1.72
//         trail: []
//       });
//     });
//   }

//   frameRate(60);
// }



// function draw() {
//   background(0);

  
//   let s9 = slider9am.value(); //calling slider values 
//   let s1 = slider1pm.value();
//   let s5 = slider5pm.value();

//   // Display times from 09:13 - 09:26 etc 
//   drawTimeLabels(s9, s1, s5);

 
//   drawAttractors();
//   updateOrbiters(s9, s1, s5); //based on csv data

//   updatePeopleSystem(s9, s1, s5); //based on csv data
// }



// function drawAttractors() {
//   fill(60, 80, 100);
//   noStroke();
//   for (let a of attractors) {
//     ellipse(a.x, a.y, attractorDiameter, attractorDiameter); //explain this 
//   }
// }


// // Milly part of the code created new function for Orbiters - people moving in preoximity to the ultrasonic sensors
// function updateOrbiters(s9, s1, s5) {
//   let sliders = [s9, s1, s5];
//   let attractorRadius = attractorDiameter / 2;

//   for (let orb of orbiters) { //explain this 
//     let sliderVal = sliders[orb.csvIndex];
//     let totalRows = orb.distances.length;
//     let rowIndex = floor(sliderVal * (totalRows - 1)); //floor claculates the closest interger value less than or equal to that number, like round making it a whole number
//     let row = orb.distances[rowIndex];

//     let val = row[orb.column];
//     if (val >= 900) val = 0; //our range was huge from 0 - 978 so capped the rance at 300 instead eliminating the really high numbers to have a more accurate visual representation

//     if (val === 0) {  //making sure that the trail continues even when value is 0 
//       orb.trail = [];
//       continue;
//     }

//     let maxRadius = 300;
//     let r = map(val, 0, 900, 0, maxRadius);

//     let target = attractors[orb.attractorIndex];

//     let x = target.x + (r + attractorRadius) * cos(orb.angle);
//     let y = target.y + (r + attractorRadius) * sin(orb.angle);

//     orb.angle += orb.speed;

//     orb.trail.push({
//       x,
//       y,
//       size: 10, //changes size of the trails
//       hue: map(val, 0, 900, 0, 360)
//     });

//     if (orb.trail.length > maxTrailLength) orb.trail.shift();

//     for (let j = 0; j < orb.trail.length; j++) {
//       let t = orb.trail[j];
//       let alpha = map(j, 0, orb.trail.length - 1, 0, 200);
//       fill(t.hue, 80, 100, alpha);
//       ellipse(t.x, t.y, t.size);
//     }
//   }
// }



// //lolas part of the code relating to the volume of people 

// function updatePeopleSystem(s9, s1, s5) {

//   let row9 = floor(s9 * (data9am.getRowCount() - 1));
//   let row1 = floor(s1 * (data1pm.getRowCount() - 1));
//   let row5 = floor(s5 * (data5pm.getRowCount() - 1));

//   let vol9 = Number(data9am.getString(row9, "volumeofpeople")) || 0;
//   let vol1 = Number(data1pm.getString(row1, "volumeofpeople")) || 0;
//   let vol5 = Number(data5pm.getString(row5, "volumeofpeople")) || 0;

//   adjustPeopleArray(people9am, vol9);
//   adjustPeopleArray(people1pm, vol1);
//   adjustPeopleArray(people5pm, vol5);

//   let t = frameCount / 60;
//   for (let v of people9am) v.update(t), v.display();
//   for (let v of people1pm) v.update(t), v.display();
//   for (let v of people5pm) v.update(t), v.display();
// }



// function adjustPeopleArray(arr, targetSize) {
//   while (arr.length < targetSize) arr.push(new Volume());
//   if (arr.length > targetSize) arr.length = targetSize;
// }



// class Volume {
//   constructor() {
//     this.initialAngle = random(0, 360);
//     this.size = random(10, 15);
//     this.radius = random(120, width / 2);
//     this.color = color(random(0, 255), random(0, 255), random(0, 255));
//     this.angularSpeed = random(2, 20);
//     this.direction = random([-1, 1]);
//   }

//   update(time) {
//     let angle = this.initialAngle + this.angularSpeed * this.direction * time;
//     let centerX = width / 2;
//     let centerY = height / 2;
//     this.posX = centerX + this.radius * cos(angle);
//     this.posY = centerY + this.radius * sin(angle);
//   }

//   display() {
//     fill(this.color);
//     noStroke();
//     ellipse(this.posX, this.posY, this.size);
//   }
// }


// //Milly part of code - drawing the time of the trains in relation to the slider 

// function drawTimeLabels(s9, s1, s5) { //calling x3 sliders
//   fill(255);

//   let mm9 = nf(floor(13 + s9 * 13), 2); //nf converts numbers like 123.456 into a string and then positions the decimal point in this case (13 + slider 9 x 13) and then move decimal point by 2 so it'll read 09:13 not 09:00.13
//   let mm1 = nf(floor(13 + s1 * 13), 2);
//   let mm5 = nf(floor(13 + s5 * 13), 2);

//   textSize(16);
//   text("9:13 → 9:" + mm9, 20, 40); //then what is above is applied to the time formatt 
//   text("1:13 → 1:" + mm1, 20, 70);
//   text("5:13 → 5:" + mm5, 20, 100);
// }
