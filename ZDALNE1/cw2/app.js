const stan = {
    elementy: [
        { nazwa: 'Catan', gracze: 4, wypozyczenia: 12 },
        { nazwa: 'Dixit', gracze: 6, wypozyczenia: 7 },
        { nazwa: 'Azul', gracze: 4, wypozyczenia: 15 },
        { nazwa: 'Carcassonne', gracze: 5, wypozyczenia: 9 },
        { nazwa: 'Splendor', gracze: 4, wypozyczenia: 4 },
        { nazwa: 'Codenames', gracze: 8, wypozyczenia: 11 },
        { nazwa: 'Wsiąść do pociągu', gracze: 5, wypozyczenia: 6 },
        { nazwa: 'Patchwork', gracze: 2, wypozyczenia: 3 }
    ],
    odwrocone: false
};
const lista = document.querySelector('#lista');
const licznik = document.querySelector('#licznik');
const odwroc = document.querySelector('#odwroc');
const nowaLista = [...stan.elementy];
nowaLista.sort((a, b) => b.wypozyczenia - a.wypozyczenia);

function render() {

    lista.replaceChildren();
    for (const p of nowaLista){
        const li = document.createElement('li');

        const strong = document.createElement('strong');
        strong.textContent = p.nazwa;
      
        const span = document.createElement('span');
        span.className = 'meta';

        span.textContent = `Liczba graczy: ${p.gracze}, Wypozyczenia: ${p.wypozyczenia}`
        li.append(strong, ' ' ,span);
        lista.append(li);
        
        

        
        
    }
    
    licznik.textContent = `Elementow: ${nowaLista.length}`;

}

    odwroc.addEventListener( 'click', () => {
        stan.odwrocone = !stan.odwrocone;
        nowaLista.reverse();
        render();
});


render();