W projekcie użyto AI do stworzenia funkcji switchMetric() służącą do stworzenia przycisku rotującego w kółko pomiędzy wartościami. 



`<button id="UnitButton" onclick="switchMetric()">Sortuj: Likes</button>`

```
function switchMetric() {
  current = wykresy.cycleCompared();
  document.getElementById('UnitButton').textContent = `Sortuj: ${current.label}`;
}
```
```
  p.cycleCompared = function () {
    keys = Object.keys(units);
    currentIndex = keys.indexOf(activeCompare.key);
    nextKey = keys[(currentIndex + 1) % keys.length];
    p.setCompared(nextKey);
    return activeCompare;
  };
```