//scatter graph for bread breanding observations 

let table;
let margin = 60;

async function setup () {
createCanvas(700, 500);
 table = await loadTable("/assets/Meso.csv", ",", "header");
}




function draw() {
  background(255);

  drawAxes();

  let heights = table.getColumn("Price");
  let prices = table.getColumn("Shelf Height");

  let minH = min(heights);
  let maxH = max(heights);

  let minP = min(prices);
  let maxP = max(prices);

  for (let r = 0; r < table.getRowCount(); r++) {

    let shelf = table.getNum(r, "Shelf Height");
    let price = table.getNum(r, "Price");
    let colour = table.getString(r, "Colour");

    let x = map(price, minH, maxH, margin, width - margin);
    let y = map(shelf, minP, maxP, height - margin, margin);

    fill(colour);
    stroke(0);
    circle(x, y, 10);
  }
}

function drawAxes() {

  stroke(0);

  // x axis
  line(margin, height - margin, width - margin, height - margin);

  // y axis
  line(margin, margin, margin, height - margin);

  fill(0);
  textAlign(CENTER);

  text("Price (£)", width/2, height - 20);

  push();
  translate(20, height/2);
  rotate(-HALF_PI);
  text("Shelf Height", 0, 0);
  pop();
}