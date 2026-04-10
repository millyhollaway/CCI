//Hole Detector in Bread - drawring bounding box 


let img;

async function setup() {
  createCanvas(windowWidth, windowHeight);
  img = await loadImage('assets/Jasons.png');
  img.resize(800, 800);
}

function draw() {
  background(220);
  image(img, 0, 0);

  // Get the pixel under the mouse
  let px = get(mouseX, mouseY); // [r, g, b, a]
  let pixelArea = get(mouseX, mouseY,100,100);
  let pixelZoom = get(mouseX, mouseY,50,50);
  let areaSize = 70;
  pixelArea.loadPixels();

  let r = px[0];
  let g = px[1];
  let b = px[2];

  // Compute brightness
  let bright = 0.299*r + 0.587*g + 0.114*b;

  // Threshold for dark/light detection
  let threshold = 100; // 0-255, adjust as needed

  if (bright < threshold) {
    fill(255, 0, 0); // red for dark area
    text("Hole Detected", mouseX + 10, mouseY);
  } else {
    //fill(0, 255, 0); // green for light area
    image(pixelZoom, mouseX -25, mouseY -25, areaSize, areaSize); //this is wrong right now, code is not doing anything, used to be light area. Could create pixel zoom in on mouse 
  }

  // Optional: show pixel color as a small square
  fill(px);
  square(windowWidth - 60, windowHeight - 60, 50);


  // Display larger pixel area as square
  //image(pixelArea, windowWidth - 110, 0, areaSize, areaSize);

  // Track bounding box of dark pixels
  let darkXMin = areaSize, darkXMax = 0;
  let darkYMin = areaSize, darkYMax = 0;
  let darkFound = false;
  let darkPixelCount = 0;

  // Analyse pixel area
  for (let y = 0; y < pixelArea.height; y++) {
    for (let x = 0; x < pixelArea.width; x++) {
      let i = (y * pixelArea.width + x) * 4; // width, not height
      let r2 = pixelArea.pixels[i + 0];
      let g2 = pixelArea.pixels[i + 1];
      let b2 = pixelArea.pixels[i + 2];
      let a2 = pixelArea.pixels[i + 3];


    let bright2 = 0.299*r2 + 0.587*g2 + 0.114*b2;

          if (bright2 < threshold) {
        darkFound = true;
        darkPixelCount++;
        if (x < darkXMin) darkXMin = x;
        if (x > darkXMax) darkXMax = x;
        if (y < darkYMin) darkYMin = y;
        if (y > darkYMax) darkYMax = y;
      }
    }
  }

  // Draw bounding box around dark pixels
  if (darkPixelCount > 300) {
  noFill();
  stroke(255,0,0);
  strokeWeight(2);

  rect(
    mouseX - areaSize/2 + darkXMin, mouseY - areaSize/2 + darkYMin, darkXMax - darkXMin, darkYMax - darkYMin
  );
}

      // Could compute brightness??
      // let bright2 = 0.299*r2 + 0.587*g2 + 0.114*b2;
      // console.log(bright2);
    }
  











