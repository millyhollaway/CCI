

//Creating Irti's improvements 
//save button - save data into file 
//load button - loading data into 
//labelling all the sliders 
//creating x3 screens to compare data visually 
//make background same colour 

//Lola and Milly Combined Sketch 

let dataFiles = ["9amData.csv", "1pmData.csv", "5pmData.csv"];

let orbiters = [];
let attractors = [];
const attractorDiameter = 50;
const maxTrailLength = 100;

let people9am = [], people1pm = [], people5pm = [];
let data9am, data1pm, data5pm;

let slider9am, slider1pm, slider5pm;


async function setup() {
  createCanvas(900, 900);
  colorMode(HSB, 360, 150, 100, 255); //hue, saturation, brightness 
  angleMode(DEGREES); //changed eveything from radions in milly's sketch to degrees to be compatible 

  
  //loading data from x3 csv's
  data9am = await loadTable('9amData.csv', ',', 'header');
  data1pm = await loadTable('1pmData.csv', ',', 'header');
  data5pm = await loadTable('5pmData.csv', ',', 'header');


  console.log("9AM rows:", data9am.getRowCount());
  console.log("1PM rows:", data1pm.getRowCount());
  console.log("5PM rows:", data5pm.getRowCount());

  
  slider9am = createSlider(0, 1, 0, 0.001).position(600, 970).size(200); //x3 sliders which influence volume of people time, standing, sitting1 , sitting2 columns 
  slider1pm = createSlider(0, 1, 0, 0.001).position(900, 970).size(200); //create slider values min, max, default value, step spacing between each value
  slider5pm = createSlider(0, 1, 0, 0.001).position(1200, 970).size(200);


  
  for (let f = 0; f < dataFiles.length; f++) { 
    let table = [data9am, data1pm, data5pm][f];

    let rows = [];
    for (let r = 0; r < table.getRowCount(); r++) {
      rows.push({
        standing: Number(table.getNum(r, "standing")) || 0,
        sitting1: Number(table.getNum(r, "sitting1")) || 0,
        sitting2: Number(table.getNum(r, "sitting2")) || 0
      });
    }

    ["standing", "sitting1", "sitting2"].forEach((colName, index) => { //index = 0 based position in an array 
      orbiters.push({
        csvIndex: f,
        column: colName,
        attractorIndex: index,
        distances: rows,
        angle: random(360), //changed to degreese from 2 PI
        speed: random(0.5, 2), //change speed measurements from radians to degrees. degrees = radians  * (180/PI). 0.01 x 180/3.14 = 0.57  0.03 x 180/3.14 = 1.72
        trail: []
      });
    });
  }

  frameRate(60);
}



function draw() {
  background(0);

  
  let s9 = slider9am.value(); //calling slider values 
  let s1 = slider1pm.value();
  let s5 = slider5pm.value();


  // Display times from 09:13 - 09:26 etc 
  drawTimeLabels(s9, s1, s5);

  updatePeopleSystem(s9, s1, s5); //based on csv data

  fill(0);
  ellipse(420,150,110,110); // top - standing ellipse to block out attactors
  ellipse(250,450,110,110); // middle - sitting1
  ellipse(650,650,110,110); //bottom right - sitting2

  // fill(255);
  // text("Standing",460,150);
  // text("Sitting next to two seats",290,450);
  // text("Sitting next to barrier", 690,650);

  updateOrbiters(s9, s1, s5); //based on csv data

  drawAttractors();

  fill(255);
  textSize(30);
  text("Windrush Line", 40,50);

// call data display csv on canvas
//   fill(255); 
// text("Standing",460,150,);
// text("Sitting next to two seats",290,450);
// text("Sitting next to barrier", 690,650);

// show csv numbers
drawCSVValues(s9, s1, s5);

}



function drawAttractors() {
  fill(300, 200, 100); //attractors colour
  noStroke();

  ellipse(420,150, attractorDiameter); //top - standing
  ellipse(250,450, attractorDiameter); //middle - sitting1
  ellipse(650,650, attractorDiameter); //bottom right - Sitting2

}


// Milly part of the code created new function for Orbiters - people moving in preoximity to the ultrasonic sensors
function updateOrbiters(s9, s1, s5) {
  let sliders = [s9, s1, s5];
  let attractorRadius = attractorDiameter / 2;


  for (let orb of orbiters) { //explain this 
    let sliderVal = sliders[orb.csvIndex];
    let totalRows = orb.distances.length;
    let rowIndex = floor(sliderVal * (totalRows - 1)); //floor claculates the closest interger value less than or equal to that number, like round making it a whole number
    let row = orb.distances[rowIndex];

    let val = row[orb.column];
    if (val >= 900) val = 0; //our range was huge from 0 - 978 so capped the rance at 300 instead eliminating the really high numbers to have a more accurate visual representation

    if (val === 0) {  //making sure that the trail continues even when value is 0 
      orb.trail = [];
      continue;
    }

    let maxRadius = 300;
    let r = map(val, 0, 900, 0, maxRadius);

    let centerX, centerY;

    if(orb.attractorIndex === 0) {
      centerX = 420;
      centerY = 150;
    } else if (orb.attractorIndex === 1) {
      centerX = 250;
      centerY = 450;
    } else if (orb.attractorIndex === 2) {
      centerX = 650;
      centerY = 650;
    }

    let x = centerX + (r + attractorRadius) * cos(orb.angle);
    let y = centerY + (r + attractorRadius) * sin(orb.angle);

    orb.angle += orb.speed;

    orb.trail.push({
      x,
      y,
      size: 10, //changes size of the trails
      hue: map(val, 0, 900, 0, 360) //chanign colours of orbiters so that the closer it is to the attaractor the warmer the colour
    });

    if (orb.trail.length > maxTrailLength) orb.trail.shift();

    for (let j = 0; j < orb.trail.length; j++) {
      let t = orb.trail[j];
      let alpha = map(j, 0, orb.trail.length - 1, 0, 200);
      fill(t.hue, 80, 100, alpha);
      ellipse(t.x, t.y, t.size);
    }
  }
}



//lolas part of the code relating to the volume of people 

function updatePeopleSystem(s9, s1, s5) {

  let row9 = floor(s9 * (data9am.getRowCount() - 1));
  let row1 = floor(s1 * (data1pm.getRowCount() - 1));
  let row5 = floor(s5 * (data5pm.getRowCount() - 1));

  let vol9 = Number(data9am.getString(row9, "volumeofpeople")) || 0;
  let vol1 = Number(data1pm.getString(row1, "volumeofpeople")) || 0;
  let vol5 = Number(data5pm.getString(row5, "volumeofpeople")) || 0;

  adjustPeopleArray(people9am, vol9);
  adjustPeopleArray(people1pm, vol1);
  adjustPeopleArray(people5pm, vol5);

  let t = frameCount / 60;
  for (let v of people9am) v.update(t), v.display();
  for (let v of people1pm) v.update(t), v.display();
  for (let v of people5pm) v.update(t), v.display();
}



function adjustPeopleArray(arr, targetSize) {
  while (arr.length < targetSize) arr.push(new Volume());
  if (arr.length > targetSize) arr.length = targetSize;
}



class Volume {
  constructor() {
    this.initialAngle = random(0, 360);
    this.size = random(10, 15);
    this.radius = random(120, width / 2);
    this.color = color(random(0, 255), random(0, 255), random(0, 255));
    this.angularSpeed = random(2, 20);
    this.direction = random([-1, 1]);
  }

  update(time) {
    let angle = this.initialAngle + this.angularSpeed * this.direction * time;
    let centerX = width / 2;
    let centerY = height / 2;
    this.posX = centerX + this.radius * cos(angle);
    this.posY = centerY + this.radius * sin(angle);
  }

  display() {
    fill(this.color);
    noStroke();
    ellipse(this.posX, this.posY, this.size);
  }
}


//Milly part of code - drawing the time of the trains in relation to the slider 

function drawTimeLabels(s9, s1, s5) { //calling x3 sliders
  fill(255);

  let mm9 = nf(floor(13 + s9 * 13), 2); //nf converts numbers like 123.456 into a string and then positions the decimal point in this case (13 + slider 9 x 13) and then move decimal point by 2 so it'll read 09:13 not 09:00.13
  let mm1 = nf(floor(13 + s1 * 13), 2);
  let mm5 = nf(floor(13 + s5 * 13), 2);

  textSize(16);
  text("9:13 → 9:" + mm9, 100, 850); //then what is above is applied to the time formatt 
  text("1:13 → 1:" + mm1, 400, 850);
  text("5:13 → 5:" + mm5, 700, 850);
}



//displaying csv data on canvas
 function drawCSVValues(s9, s1, s5) {

  fill(255);
  textSize(16);

  // get row index from sliders (same logic as your other functions)
  let row9 = floor(s9 * (data9am.getRowCount() - 1));
  let row1 = floor(s1 * (data1pm.getRowCount() -1));
  let row5 = floor(s5 * (data5pm.getRowCount () -1));

  // read values from 9am,1pm and 5pm data
  let stand = data9am.getNum(row9, "standing") || 0;
  let sit1  = data9am.getNum(row9, "sitting1") || 0;
  let sit2  = data9am.getNum(row9, "sitting2") || 0;

  let stand1 = data1pm.getNum(row1, "standing") || 0;
  let sit11 = data1pm.getNum(row1, "sitting1") || 0;
  let sit21  = data1pm.getNum(row1, "sitting2") || 0;

  let stand5 = data5pm.getNum(row5, "standing") || 0;
  let sit15 = data5pm.getNum(row5, "sitting1") || 0;
  let sit25  = data5pm.getNum(row5, "sitting2") || 0;

  
if (s9 > 0) {
    let row9 = floor(s9 * (data9am.getRowCount() - 1));
    let stand = data9am.getNum(row9, "standing") || 0;
    let sit1  = data9am.getNum(row9, "sitting1") || 0;
    let sit2  = data9am.getNum(row9, "sitting2") || 0;

    text("9AM - Standing: " + stand + "cm", 500, 120);
    text("9AM - Sitting 1: " + sit1 + "cm", 300, 420);
    text("9AM - Sitting 2: " + sit2 + "cm", 700, 620);

}

if (s1 > 0) {
    let row1 = floor(s1 * (data1pm.getRowCount() - 1));
    let stand = data1pm.getNum(row1, "standing") || 0;
    let sit1  = data1pm.getNum(row1, "sitting1") || 0;
    let sit2  = data1pm.getNum(row1, "sitting2") || 0;

  //1pm
  text("1PM Standing: " + stand1 + "cm", 500, 140);
  text("1PM Sitting 1: " + sit11 + "cm", 300, 440);
  text("1PM Sitting 2: " + sit21 + "cm", 700, 640);
}

 if (s5 > 0) {
    let row5 = floor(s5 * (data5pm.getRowCount() - 1));
    let stand = data5pm.getNum(row5, "standing") || 0;
    let sit1  = data5pm.getNum(row5, "sitting1") || 0;
    let sit2  = data5pm.getNum(row5, "sitting2") || 0;

  //5pm
  text("5PM Standing: " + stand5 + "cm", 500, 160, );
  text("5PM Sitting 1: " + sit15 + "cm", 300, 460 );
  text("5PM Sitting 2:" + sit25 + "cm", 700, 660);
}

 }
