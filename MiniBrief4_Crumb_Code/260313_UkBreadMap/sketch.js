//Circle Table represnting Bread Consumed (g) Per Person per week on average 

let estimate = [];
let regions = [];
let breadTypes = [];
let table;

async function setup() {

createCanvas(1000, 1000);
   
    table = await loadTable('/assets/Bread_Region.csv', ',', 'header')
   console.log(table.getRowCount());

    for (let r = 0; r < table.getRowCount(); r++) {

    let val = Number(table.getString(r, "estimate"));
    let region = table.getString(r, "hhcatDescription");
    let bread = table.getString(r, "codeDESCRIPTION");

      if (!isNaN(val)) {
      estimate.push(val);
      regions.push(region);
      breadTypes.push(bread);
    
} 

    }

console.log(estimate);

noLoop();

}

function draw() {
    background(0);

    fill(255);

        let minVal = min(estimate);
        let maxVal = max(estimate);

        let regionRow = [...new Set(regions)];
        let breadCols = [...new Set(breadTypes)];

        let spacingX = 70;
        let spacingY = 70;
        let offsetX = 100; //spacing for rows
        let offsetY = 100; //spacing for columns

        for (let c = 0; c < breadCols.length; c++) {
            let x = 155 + c * spacingX;
            let y = offsetY - 80;
            text(breadCols[c], x, y,60,100); //last two numbers make the text go onto different lines specified by pixels 
        }

        for (let r = 0; r < regionRow.length; r++) {
            let x = offsetX - 100;
            let y = offsetY + r * spacingY + 50; //last number moves text up or down 
            text(regionRow[r], x, y);
        }

        for (let i = 0; i < estimate.length; i++) {

            let size = map(estimate[i], minVal, maxVal, 8,70);  //min val 10pixels max val 60pixels 

            let region = regions[i];
            let row = regionRow.indexOf(region);
            let col = breadCols.indexOf(breadTypes[i]);

            //let circles = i % 10; //circles per row group 

            let x = 80 + col * 70 +100; //last numbers move dots left or right 
            let y = 80 + row * 70 + 60; //last numbers move dots up or down 

            fill(255);
            noStroke(0);

            ellipse(x,y,size,size);

        }   

        
     }



     //Key 
     //Largest Circle 213g 
     //Big Circle 154g
     //Medium Circle 83g
     //Small Circle 27g
     //Smallest Circle 0.1g 
