const KROK = 5;
const MAX = KROK * 10;
// stan — jedyne źródło prawdy
const stan = { licznik: 0 };
const wartosc = document.querySelector('#wartosc');
const plus = document.querySelector('#plus');
const minus = document.querySelector('#minus');
const info = document.querySelector('#info');
const zeruj = document.querySelector('#zeruj');

function render() {
    
    wartosc.textContent = stan.licznik;
    info.textContent = `${KROK}, ${MAX}`;
    wartosc.classList.toggle('max', stan.licznik === MAX);
    plus.toggle('disabled', stan.licznik == MAX);
    minus.toggle('disabled', stan.licznik == 0);
}

plus.addEventListener('click', () => {

    stan.licznik = Math.min(MAX, stan.licznik + KROK);;
    render();
});

minus.addEventListener('click', () => {

    stan.licznik = Math.max(0, stan.licznik - KROK);
    render();
});

zeruj.addEventListener('click', () => {

    stan.licznik = 0;
    render();
});
render();