function szkic(p) {
  let dane = [];
  let kontener;



  p.setup = async function () {
    data = await p.loadJSON('bunnies.json');
    kontener = document.getElementById('wykres');
    p.createCanvas(420, 450);
    dane = data.map(item => ({
      like : Number(item.like),
      nazwa : item.nazwa
    }));

    dane.sort(function(a, b){return b.like - a.like});

  };

  p.draw = function () {
    if (!dane.length) return;
    p.background('#d17c7c');
    p.fill('#46425e');
    

    let szer = p.width / dane.length;
    
    for (let i = 0; i < dane.length; i++){
      let h = p.map(dane[i].like, 0, p.max(dane.map(el => el.like)), 0, p.height - 40);
      let x = i * szer + 10;
      let y = p.height - h;
      p.stroke('#5b768d');
      p.strokeWeight(3);
      p.rect(x, y, szer - 20, h);
      p.noStroke();
     
      p.textSize(12);
      p.textStyle(p.BOLD);
      p.text(dane[i].nazwa, x , y- 8); 
    }
  }




}
new p5(szkic, 'wykres'); A