// Scatter Plot: Bread Price vs Shelf Height 

let data;
let scatterData;

async function setup() {

  createCanvas(700, 500);

  // Load dataset as dataframe
  data = await tableToDataFrame('assets/Meso.csv', ',', 'header');


  // Clean Bread Type column
  data = data.addColumn('BreadTypeClean', (row) => {

    let bread = String(row['Bread Type'] || '')
      .trim()
      .toLowerCase();

    if (bread === 'white') return 'White';
    if (bread === 'brown') return 'Brown';
    if (bread === 'wholemeal') return 'Wholemeal';

    return 'Other';
  });


  // Filter rows with valid values
  scatterData = data.filter((row) => {

    return row['Price'] !== null &&
           row['Shelf Height'] !== null &&
           row['Colour'] !== null;

  });

}


function draw() {

  background(250);


  // If data hasn't loaded yet
  if (!scatterData) {

    fill(20);
    noStroke();
    textSize(18);
    textAlign(CENTER, CENTER);

    text('Loading bread dataset...', width / 2, height / 2);

    return;
  }


  // Reset hover state each frame
  p5.prototype.chart.hoverState.active = false;


  // Scatter Plot
  scatter(scatterData, {

    x: 'Price',
    y: 'Shelf Height',

    color: 'Colour',

    title: 'Bread Placement: Price vs Shelf Height',

    subtitle: 'Colours represent different bread categories',

    xLabel: 'Price (£)',

    yLabel: 'Shelf Height',

    pointStyle: 'filled',

    palette: ['#a4107f', '#8ef97d', '#12bbf3e9', '#b989e6e9', '#f1f466e9', '#f292cfe9', '#165bf0e9', '#efa628e9', '#702eaee9', '#6b4847e9'],

    minSize: 5,
    maxSize: 12,

    margin: { top: 100, right: 150, bottom: 70, left: 70 },

    legend: true,

    tooltipColumns: [
      { col: 'Price', label: 'Price (£)' },
      { col: 'Shelf Height', label: 'Shelf Height' },
      { col: 'Bread Type', label: 'Bread Type' },
      { col: 'Brand', label: 'Brand' }
    ]

  });


  

  // Access hover state from chart library
  let hover = p5.prototype.chart.hoverState;


if (hover.active && hover.content) {

  // Assuming Bread Brand is in the tooltip
  let brandText = '';
  for (let i = 0; i < hover.content.length; i++) {
    if (hover.content[i].toLowerCase().startsWith('brand:')) {
      brandText = hover.content[i].replace(/^Brand:\s*/i, '');
      break;
    }
  }

  if (brandText) {
    fill(0);
    textSize(14);
    textAlign(LEFT, BOTTOM);
    text('Brand: ' + brandText, mouseX + 10, mouseY - 10);
  }
}


  if (hover.active && hover.content && hover.content.length > 0) {

    let breadText = '';

    for (let i = 0; i < hover.content.length; i++) {

      const line = String(hover.content[i]);

      if (line.toLowerCase().startsWith('bread type:')) {

        breadText = line;

        break;

      }
    }


    if (breadText) {

      fill(20);
      noStroke();

      textSize(14);

      textAlign(LEFT, BOTTOM);

      text(
        'Bread Type: ' + breadText.replace(/^Bread Type:\s*/i, ''),
        20,
        height - 15
      );

    }
  }
}