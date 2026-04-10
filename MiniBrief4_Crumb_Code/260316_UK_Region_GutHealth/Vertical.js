// //Uk Gut health - from [/](https://onlinelibrary.wiley.com/doi/full/10.1111/nmo.14574) 


//Vertical Data Formatt 


let percentages = [];
let regions = [];

async function setup() {
    createCanvas(600, 900);

    table = await loadTable('/assets/UkRegionGutHealth.csv', ',', 'header');
    console.log(table.getRowCount());

      for (let r = 0; r < table.getRowCount(); r++) {

    let val = Number(table.getString(r, "Percentage"));
    let region = table.getString(r, "Region");

    percentages.push(val);
    regions.push(region);

}

}

function draw() {
    background(0);

    fill(255);
    textAlign(CENTER);
    textSize(20);
    text('UK Gut Issues', 100,100);

    let spacing = 70;

     for (let i = 0; i < percentages.length; i++) {
    let x = height / 2;
    let y = spacing * (i + 1);

   
    let size = map(percentages[i], 0, 100, 10, 150);

    fill(240,77,14);
    noStroke();
    ellipse(x, y, size, size);

        // Label
    fill(255);
    textAlign(CENTER);
    textSize(12);
    textAlign(RIGHT,CENTER);
    text(regions[i], x - size / 2 - 10, y);
    text(percentages[i] + "%", x + size / 2  + 45, y);
}



}




