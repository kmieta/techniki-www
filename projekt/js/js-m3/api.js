export async function pobierzDane(adres) {
    const odpowiedz = await fetch(adres);

    if(!odpowiedz.ok){
        throw new Error(`${odpowiedz.status}`);
    } 
    const dane = await odpowiedz.json();
    return dane
}