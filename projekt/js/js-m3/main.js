import render from './widok.js';
import { stan } from './stan.js';
import { pobierzDane } from './api.js';

const OPOZNIENIE = 1000;

export function czekaj(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function wczytaj() {
    wynik.textContent = ''
    stan.status = 'ladowanie';
    render();
    try {
        await czekaj(OPOZNIENIE);
        stan.bunny = await pobierzDane(stan.adres);
        stan.status = 'gotowe';
    } catch (err) {
        stan.status = 'blad';
        stan.blad = err.message;
    }
    render();
}

const ponow = document.querySelector('#ponow');
const odwroc = document.querySelector('#odwroc');
const zrodlo = document.querySelector('#zrodlo');
const formularz = document.querySelector('#formularz');
const wynik = document.querySelector('#wynik');

odwroc.addEventListener('click', () => { 
    stan.odwrocone = !stan.odwrocone;
    render(); 
}); 

formularz.addEventListener('submit', (e) => {
    e.preventDefault();
    const wybor = new FormData(formularz).get('bunny');
    wynik.textContent = `Zagłosowano na: ${wybor}!`;
});

zrodlo.addEventListener('change', (e) =>{
    stan.adres = e.target.value;
    wczytaj();
});

ponow.addEventListener('click', () => {
    wczytaj();
});

wczytaj();