// //Uk Gut health - from [/](https://onlinelibrary.wiley.com/doi/full/10.1111/nmo.14574) 

//Vertical Correct Colour 

let data = [];
let table;

async function setup() {
    table = await loadTable('assets/UkRegionGutHealth.csv', ',', 'header');

    createCanvas(600, 900);

    console.log(table.getRowCount());

    for (let r = 0; r < table.getRowCount(); r++) {
        let val = Number(table.getString(r, "Percentage"));
        let region = table.getString(r, "Region");

        data.push({ region: region, percentage: val });
    }

    data.sort((a, b) => a.percentage - b.percentage);
}


function draw() {
    background(0);

    fill(255);
    textAlign(CENTER);
    textSize(20);
    text('UK Gut Issues', 85, 25);

    let spacing = 70;

    for (let i = 0; i < data.length; i++) {
        let x = width / 2;
        let y = spacing * (i) + 70;

        
        let size = map(data[i].percentage, 0, 100, 10, 150);

        fill(240, 77, 14);
        noStroke();
        ellipse(x, y, size, size);

        // Labels
        fill(255);
        textSize(12);

        // Region (left)
        textAlign(RIGHT, CENTER);
        text(data[i].region, x - size / 2 - 10, y);

        // Percentage (right)
        textAlign(LEFT, CENTER);
        text(data[i].percentage + "%", x + size / 2 + 10, y);
    }
}