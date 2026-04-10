
// // Line of Productivity Most Productive Employee 
// let lineEnd = -400;
// let speed = 1;

// //Percentage 
// let percent = 0;
// //let display = 0;


// function setup() {
//   createCanvas(900, 900);

// }

// function draw() {
//   background(20);
  
//   textSize(15);
//   strokeWeight(1);
//   text("Most Productive Employee",89,75);
//   strokeWeight(1);
//   //text(percentage + '%',20,100);
//   // let percent = map(lineEnd, 0, width, 0, 500);
//    //let percent = (((lineEnd - 90)/5);
//   //let display = constrain(percent, 0, 100);
//    let displayPercent = (lineEnd - 90)/5;
//   //text(round(displayPercent) + "%", lineEnd +510, 94);
//   let percent = map(lineEnd, -400, 200,10,600);
//   text(round(percent/6) + "%", lineEnd +510, 94);

//   //canvasWidth/canvasHeight
  
//   fill(255);
//   strokeWeight(5)
//   stroke(255);
//   line(90, 90, 500 + lineEnd, 90); //x,y,x,y
  
//   // Change length
//   lineEnd += speed;


  
//   // Reverse direction at limits
//   if (lineEnd > 200 || lineEnd < -400) {
//     speed *= -1;
//   }

// console.log(percent/6);

// }






// Line of Productivity
let lineEnd = -400;
let lineEnd2 = 0;
let speed = 1;
let speed2 = 2;

//Percentage 
let percent = 0;
let percent2 = 0;
//let display = 0;


function setup() {
  createCanvas(900, 900);

}


function draw() {
  background(20);
  
  textSize(15);
  strokeWeight(1);
  text("Most Productive Employee",89,75);
  strokeWeight(1);

  text("Employee: B-202159",89,120);
  strokeWeight(1);

  //let displayPercent = (lineEnd - 90)/5;
  let percent = map(lineEnd, -400, 200,10,600);
  text(round(percent/6) + "%", lineEnd +510, 94);

  //let displayPercent2 = (lineEnd2 - 90)/5;
  let percent2 = map(lineEnd2, -400, 200,10,600);
  text(round(percent2/6) + "%", lineEnd2 +510, 135);
  
  fill(255);
  strokeWeight(5)
  stroke(255);
  line(90, 90, 500 + lineEnd, 90); //x,y,x,y
  line(90, 130, 500 + lineEnd2, 130); //x,y,x,y
  
  // Change length
  lineEnd += speed;
  lineEnd2 += speed2;
  
  // Reverse direction at limits
  if (lineEnd > 200 || lineEnd < -400) {
    speed *= -1;
  }

  // Reverse direction at limits
  if (lineEnd2 > 200 || lineEnd2 < -400) {
    speed2 *= -1;
  }



console.log(percent/6);

}







