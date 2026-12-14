import { stan } from './stan.js';

const lista = document.querySelector('#lista'); 
const licznik = document.querySelector('#licznik'); 

export default function render() { 
 const widok = [...stan.bunny].sort((a, b) => a.nazwa.localeCompare(b.nazwa, 'pl'));

  if (stan.odwrocone) widok.reverse();
  
  const wybrany = document.querySelector('input[name="bunny"]:checked')?.value;

  lista.replaceChildren(); 

  for (const k of widok) { 
    const li = document.createElement('li');


    const img = document.createElement('img');
    img.src = k.zdjecie;
    img.alt = k.nazwa;
    img.width = 200;


    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'bunny';
    radio.value = k.nazwa;
    radio.required = true;
    radio.checked = k.nazwa === wybrany;


    const nazwa = document.createElement('strong'); 
    nazwa.textContent = k.nazwa;


    const meta = document.createElement('span'); 
    meta.textContent = ` • ${k.rasa} • ${k.wiek} lat`;

    li.append(radio, '', nazwa, meta);
    li.append(img);
    lista.append(li); 
  } 

  licznik.textContent = `Wybierz jednego z ${widok.length} króliczków tutaj obecnych`; 
}