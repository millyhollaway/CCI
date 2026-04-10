//Conductive Yarn Code using ML bridge dataset shows a circle on the screen 
//Changes colour based on how hard you pull the yarn

let ml;
let currentLabel = "Waiting...";
let stretch;
let confidence;


function setup() {
  createCanvas(400, 400);
  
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
  
  fill(255);
  ellipse(200,200,250);

  if (currentLabel === "class_1") {
    fill(0,255,0);
    ellipse(200,200,250);
    fill(0);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("Productive",width/2, height/2); 
 }

 if (currentLabel >= "class_2") {
    fill(255,165,0);
    ellipse(200,200,250);
    fill(0);
    textSize(20);
    textAlign(CENTER, CENTER);
    text("Maintaining Productivity",width/2, height/2);
 }

if (currentLabel >= "class_3") {
    fill(255,140,0);
    ellipse(200,200,250);
    fill(0);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("Peaking",width/2, height/2);
 }

 if (currentLabel >= "class_4") {
    fill(255,0,0);
    ellipse(200,200,250);
    fill(0);
    textSize(32);
    textAlign(CENTER, CENTER);
    text("Overreaching",width/2, height/2);
 }

  console.log(confidence);

}

//   fill(0);
//   textSize(32);
//   textAlign(CENTER, CENTER);
//   text(currentLabel, width/2, height/2);
