let myTable;

let maxLength = 0;
let sumDischarge = 0;
let minTemp = 100;
let maxTemp = -100;

let hoveredId = null;

// margine
let margin = 20;

// spazio
let gutter = 5;

//intestazione e legenda
let headerHeight = 100;

async function setup() {
  //carico dati
  myTable = await loadTable("assets/rivers_world.csv", ",", "header");

  createCanvas(windowWidth, 2*windowHeight);

  //console.log("dati", myTable);

  for(let numRiga=0; numRiga<myTable.getRowCount(); numRiga++){
    //carico valore lunghezza
    let length = myTable.getNum(numRiga, "length");

    if(length>maxLength) {
      maxLength = length;
    }

    //carico valore portata
    let portata = myTable.getNum(numRiga, "discharge");
    sumDischarge = sumDischarge+portata;

    //carico valore temperatura
    let temp = myTable.getNum(numRiga, "avg_temp");
    
    //minimo e massimo della temperatura pee i colori
    if (temp < minTemp) {
      minTemp = temp;
    }
    if (temp > maxTemp) {
      maxTemp = temp;
    }
  }

}

function draw() {
  background(250);

  let numberOfGutters = myTable.getRowCount() - 1;

  //spazio rimanente per le colonne
  let availableHeight = height - (2 * margin) - numberOfGutters*gutter - headerHeight;

  let posy = headerHeight + margin;
  let label = "";

  //intestazione
  fill(30, 40, 50);
  textSize(30);
  textAlign(LEFT, TOP);
  text("WORLD'S RIVERS VISUALIZATION - esercitazione 4", margin, margin);

  //legenda
  textSize(15);
  fill(50, 60, 70);
  text("Ogni rettangolo rappresenta un fiume: larghezza = lunghezza fiume, altezza = portata, colore (da scuro a chiaro) = temperatura (da fredda a calda)", margin, 2*margin +30);

  //linea
  noStroke();
  fill(150, 160, 170);
  rect(0, 3*margin +45, width, 1);

  for(let numRiga=0; numRiga<myTable.getRowCount(); numRiga++) {
    let portata = myTable.getNum(numRiga, "discharge");
    let altezza = map(portata, 0, sumDischarge, 0, availableHeight);

    let length = myTable.getNum(numRiga, "length");
    let larghezza = map(length, 0, maxLength, 0, width - 2*margin);

    let temp = myTable.getNum(numRiga, "avg_temp");

    let R = map(temp, minTemp, maxTemp, 15, 130); 
    let G  = map(temp, minTemp, maxTemp, 40, 220); 

    //tonalità fissa sul blu (200), cambiano r e g
    fill(R, G, 240);
    rect(margin, posy, larghezza, altezza, 10);

    let nome = myTable.getString(numRiga, "name");
    let continente = myTable.getString(numRiga, "continent");

    if (
      mouseX >= margin &&
      mouseX <= margin + larghezza &&
      mouseY >= posy &&
      mouseY <= posy + altezza
    ) {
      label = nome + " (" + continente + ")";
      hoveredId = nome;
    }

    posy = posy + altezza + gutter;
  }

  if (label != "") {
    //spazio rispetto al puntatore
    fill(50, 60, 70);
    textSize(15);
    text(label, mouseX+8, mouseY+16);
  }

}

function mousePressed() {

  //nuovo URL
  let newURL = `detail.html?river_name=${encodeURIComponent(hoveredId)}`;

  console.log(newURL);

  window.location.href = newURL;
}