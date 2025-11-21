import { createCardElement } from "./createCard.js";

// Diese Funktion muss noch geschrieben werden
async function search() {

    // TODO
    // 1. Es soll der aktuelle Suchbegriff aus dem Suchfeld ausgelesen werden.
    const suchbegriff = document.getElementById('search').value;
    
    if (suchbegriff) {
    // 2. Es sollen von der API passende Kleinanzeigen zu diesem Begriff geladen werden.
    let url = `/search?search_term=${suchbegriff}`;
    const response = await fetch(url);
    const data = await response.json();    

    // 3. Die erhaltenen Anzeigen sollen dann als HTML-Elemente erstellt
    //    und auf der Seite als Children von den Elemente mit
    //    der ID 'anzeigenListe' eingehängt werden.

    const anzeigenliste = document.getElementById('anzeigenListe');
    anzeigenliste.replaceChildren();

    for (let i = 0; i < data.length; i++) {
        const appendblock = createCardElement(data[i]);
        anzeigenliste.appendChild(appendblock);
    }
} else {
    const anzeigenliste = document.getElementById('anzeigenListe');
    anzeigenliste.replaceChildren();
}
}

export { search };
