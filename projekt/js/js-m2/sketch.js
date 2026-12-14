function szkic(p) {
  let dane = [];
  let kontener;

    function chartWidth() {
    return document.querySelector('.title').clientWidth - 20;
  }

  units = {
    like: { key: 'like', unit: 'likes', label: 'Popularność'},
    wiek: { key: 'wiek', unit: 'lat', label: 'Wiek'},
    waga: {key: 'waga', unit: 'kg', label: 'Waga'}
  };

  p.setCompared = function (unitName) {
    activeCompare = units[unitName];
    dane.sort((a, b) => b[activeCompare.key] - a[activeCompare.key]);
  };

  let activeCompare = units.like;



  p.cycleCompared = function () {
    keys = Object.keys(units);
    currentIndex = keys.indexOf(activeCompare.key);
    nextKey = keys[(currentIndex + 1) % keys.length];
    p.setCompared(nextKey);
    return activeCompare;
  };

  p.setup = async function () {
    data = await p.loadJSON('../json/bunnies.json');
    kontener = document.getElementById('wykres');
    p.createCanvas(chartWidth(), 450);

    dane = data.map(item => ({
      like : Number(item.like),
      nazwa : item.nazwa,
      wiek : Number(item.wiek),
      waga : Number(item.waga)

    }));

    p.setCompared('like');

  };

  p.windowResized = function () {
    p.resizeCanvas(chartWidth(), p.constrain(chartWidth() * 0.45, 300, 650));
    font_size = p.constrain(p.width * 0.015, 8, 20);
  };

  p.draw = function () {
    p.background('#d17c7c');
    let hoverItem = null;
    let szer = p.width / dane.length;
    let gap = p.constrain(szer * 0.2, 4, 20); 

    for (let i = 0; i < dane.length; i++){

      let h = p.map(dane[i][activeCompare.key], 0, p.max(dane.map(el => el[activeCompare.key])), 0, p.height - 40);
      let x = i * szer + gap / 2;
      let y = p.height - h;
      let hover = p.mouseX >= x && p.mouseX <= x + szer - gap && p.mouseY >= y && p.mouseY <= p.height;
      

      if (!hover){

        p.stroke('#5b768d');
        p.fill('#46425e');

      } else {

        p.stroke('#46425e');
        p.fill('#5b768d');
        hoverItem = dane[i];

      }

      p.strokeWeight(3);
      p.rect(x, y, szer - gap, h);
      p.noStroke();

      p.textSize(12);
      p.textStyle(p.BOLD);
      p.text(dane[i].nazwa, x , y - 8); 
      
  }

    if (hoverItem) {
      let label = `${hoverItem[activeCompare.key]} ${activeCompare.unit}`;
      p.textSize(13);
      p.textStyle(p.BOLD);

      let pad = 8;
      let boxW = p.textWidth(label) + pad * 2;
      let boxH = 26;
      let boxX = p.constrain(p.mouseX + 12, 6, p.width - boxW - 6);
      let boxY = p.constrain(p.mouseY - boxH - 8, 6, p.height - boxH - 6);

      p.stroke('#5b768d');
      p.strokeWeight(2);
      p.fill('#46425e');
      p.rect(boxX, boxY, boxW, boxH, 6);

      p.noStroke();
      p.fill('#d17c7c');
      p.textAlign(p.LEFT, p.CENTER);
      p.text(label, boxX + pad, boxY + boxH / 2);
    }
  }

}
wykresy = new p5(szkic, 'wykres'); 

function switchMetric() {
  current = wykresy.cycleCompared();
  document.getElementById('UnitButton').textContent = `Sortuj: ${current.label}`;
}