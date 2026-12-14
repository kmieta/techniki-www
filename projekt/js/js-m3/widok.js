import { stan } from './stan.js';

const lista = document.querySelector('#lista'); 
const licznik = document.querySelector('#licznik'); 
const komunikat = document.querySelector('#komunikat');
const ponow = document.querySelector('#ponow');
const odwroc = document.querySelector('#odwroc');
const zrodlo = document.querySelector('#zrodlo');
const wyslij = document.querySelector('#wyslij');

export default function render() { 

  if(stan.status == 'ladowanie'){
    zrodlo.disabled = true;
    komunikat.textContent = 'Wczytywanie…';
  } else {
    zrodlo.disabled = false;
  }

  if(stan.status == 'blad'){
    ponow.hidden = false;
    komunikat.textContent = `Błąd: ${stan.blad}`;
  } else {
    ponow.hidden = true;
  }



  if (stan.status != 'gotowe') {
    wyslij.disabled = true;
    odwroc.disabled = true;
    lista.replaceChildren();
    licznik.textContent = '';
    return;
  }

  wyslij.disabled = false;
  odwroc.disabled = false;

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
  komunikat.textContent = '';
  licznik.textContent = `Wybierz jednego z ${widok.length} króliczków tutaj obecnych`; 
}