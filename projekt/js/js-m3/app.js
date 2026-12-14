import render from './widok.js';
import { stan } from './stan.js';
import { pobierzDane } from './api.js';

stan.bunny = await pobierzDane('../json/bunnies-vote.json');
const odwroc = document.querySelector('#odwroc'); 

odwroc.addEventListener('click', () => { 
    stan.odwrocone = !stan.odwrocone;
    render(); 
}); 

const formularz = document.querySelector('#formularz');
const wynik = document.querySelector('#wynik');

formularz.addEventListener('submit', (e) => {
    e.preventDefault();
    const wybor = new FormData(formularz).get('bunny');
    wynik.textContent = `Zagłosowano na: ${wybor}!`;
});

render();