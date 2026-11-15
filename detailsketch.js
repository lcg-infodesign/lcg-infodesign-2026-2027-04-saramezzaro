let myTable;

let selectedRiver;
let minTemp = 100;
let maxTemp = -100;

let margin = 20;

async function setup() {
  myTable = await loadTable("assets/rivers_world.csv", ",", "header");
  //console.log("dati", myTable);

  createCanvas(windowWidth, windowHeight);

  let params = getURLParams();
  selectedRiver = decodeURIComponent(params['river_name']);

  //minimo e massimo della temperatura pee i colori
  for (let i = 0; i < myTable.getRowCount(); i++) {
    let temp = myTable.getNum(i, "avg_temp");
    if (temp < minTemp) {
      minTemp = temp;
    }
    if (temp > maxTemp) {
      maxTemp = temp;
    }
  }
}

function draw(){
  background(250);

  let rigaSelezionata = myTable.findRow(selectedRiver, "name");

  let nome= rigaSelezionata.getString("name");

  let continente= rigaSelezionata.getString("continent");

  //carico valore temperatura
  let temp = rigaSelezionata.getNum("avg_temp");

  let area = rigaSelezionata.getNum("area");
  let altezza = area/100000;
  let larghezza = width - 2 * margin-200;

  //colore in base alla temperatura
  let R = map(temp, minTemp, maxTemp, 15, 130); 
  let G = map(temp, minTemp, maxTemp, 40, 220); 

  //intestazione
  fill(30, 40, 50);
  textSize(30);
  textAlign(LEFT, TOP);
  text("WORLD'S RIVERS VISUALIZATION - esercitazione 4", margin, margin);

  fill(R, G, 240);
  textSize(30);
  textAlign(LEFT, TOP);
  text(nome, margin, margin+50);

  //continente
  textSize(15);
  fill(30, 40, 50);
  text("Continente: " + continente, margin, 2*margin +80);

  //legenda
  textSize(15);
  fill(50, 60, 70);
  text("Il rettangolo rappresenta il fiume selezionato: altezza = portata, colore (da scuro a chiaro) = temperatura (da fredda a calda), 1 tacca = 10 affluenti. Sono indicati lo sbocco e i paesi attraversati.", margin, 2*margin +110);

  //linea 
  noStroke();
  fill(150, 160, 170);
  rect(0, 3*margin +125, width, 1);

  //fiume selezionato
  fill(R, G, 240);
  rect(margin, height/2 -altezza/2, larghezza, altezza, 10);

  //affluenti
  let affluenti = rigaSelezionata.getNum("tributaries");
  let lunghezzaAff = 3;
  let blocchi = floor(affluenti/10);
  let distanzaAff = larghezza/blocchi;

  for(let i=0; i<blocchi; i++){
    fill(250);
    rect(margin+distanzaAff*(i+1)-lunghezzaAff/2, height/2 -altezza/2-1, lunghezzaAff, altezza+2);
  }

  //sfocio
  let sfocio = rigaSelezionata.getString("outflow");
  textSize(15);
  fill(30, 40, 50);
  textAlign(LEFT, TOP);
  text(sfocio, larghezza+margin*2, height/2-5);

  //paesi attraversati
  let paesi = rigaSelezionata.getString("countries");
  let paesiDivisi = paesi.split(",");
  let numPaesi = paesiDivisi.length;
  let distPaesi = larghezza/(numPaesi+1);

  //console.log("paesi", paesiDivisi);

  for(let i=0; i<numPaesi; i++){
    let nomePaese = paesiDivisi[i];
    if(i%2==0){
      fill(R, G, 240);
      rect(margin+distPaesi*(i+1)-1.5, height/2+altezza/2, 3, 80);
      circle(margin+distPaesi*(i+1), height/2+altezza/2+80, 14); 

      textSize(15);
      fill(30, 40, 50);
      textAlign(CENTER, TOP);
      text(nomePaese, margin+distPaesi*(i+1), height/2+altezza/2+80+10);
    } else {
      fill(R, G, 240);
      rect(margin+distPaesi*(i+1)-1.5, height/2+altezza/2, 3, 150);
      circle(margin+distPaesi*(i+1), height/2+altezza/2+150, 14); 

      textSize(15);
      fill(30, 40, 50);
      textAlign(CENTER, TOP);
      text(nomePaese, margin+distPaesi*(i+1), height/2+altezza/2+150+10);
    }
  }

}
