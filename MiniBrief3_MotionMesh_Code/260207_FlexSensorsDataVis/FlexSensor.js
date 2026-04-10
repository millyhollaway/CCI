//Flex Sensor using ML bridge dataset shows a circle on the screen 
//Changes colour based on how hard you pull the yarn

let ml;
let currentLabel = "Waiting...";
let flex;
let confidence;

let cx = 450;
let cy = 450; //moving small circles around main circle
let ringRadius = 100;
let chainCount = 12;
let chainSpacing = 20;




function setup() {
  createCanvas(900, 900);
  
  // Auto-connects to localhost:3100
  ml = new MLBridge();
  
  // Listen for predictions
  ml.onPrediction((data) => {
    if (data.label) {
      currentLabel = data.label;
        confidence = int(data.confidence * 100) + "%";
    
    } else if (data.regression) {
      // Handle Regression
      currentLabel = "";
      for (let key in data.regression) {
        currentLabel += key + ": " + nf(data.regression[key], 1, 2) + "\n";
      }

    }
  });
}

function draw() {
  background(20);

   text(`x: ${mouseX}, y: ${mouseY}`, 200, 40);

  
  fill(255);
  ellipse(450,450,200);
  
  //7 circles around the center
  for (let i = 0; i < 7; i++) {
    let angle = TWO_PI / 7 * i;

    let x = cx + cos(angle) * ringRadius;
    let y = cy + sin(angle) * ringRadius;


    // diagonal outward chain of 12 circles
    for (let j = 1; j <= chainCount; j++) {
      let dx = cos(angle) * j * chainSpacing;
      let dy = sin(angle) * j * chainSpacing;

      ellipse(x + dx, y + dy, 20);
    }
  }

      if (currentLabel === "class_1") {
    fill(0,255,0);
    ellipse(450,450,200);
    fill(0);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("Standing",450,450); 
 }

 if (currentLabel >= "class_2") {
    fill(255,165,0);
    ellipse(450,450,200);
    fill(0);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("Stretched",450,450);
 }

if (currentLabel >= "class_3") {
    fill(255,140,0);
    ellipse(450,450,200);
    fill(0);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("Peaking",450,450);
 }

//  if (currentLabel >= "class_4") {
//     fill(255,0,0);
//     ellipse(450,450,200);
//     fill(0);
//     textSize(32);
//     textAlign(CENTER, CENTER);
//     text("Overreaching",450,450);
//  }

  fill(255);
textSize(22);
textAlign(CENTER, CENTER);
text("MON",368, 86);

text("TUE",682, 151);

text("WED",850, 450);

text("THU",700, 750);

text("FRI",370, 812);

text("SAT",106, 605);

text("SUN",106, 280);

  
}




//    console.log(confidence);
// }


   

