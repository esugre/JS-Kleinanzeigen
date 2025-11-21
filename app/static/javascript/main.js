import { search } from "./modules/search.js";

function main() {
    // TODO
    // Hier müssen die Event Listener hinzugefügt werden,
    // so dass die Funktion "search" aufgerufen wird, wenn
    // man auf den Suchen-Button klickt
    const button = document.getElementById('searchButton');
    button.addEventListener('click', search);
    
    // Workarround für Event bei Enter ohne form/submit-Umbau des html
    // keyup - Taste losgelassen, also eingabe-ende
    // event => {...} Arrow Function, also wenn event ausgeführt, mache das ...
    const searchbar = document.getElementById('search');
    searchbar.addEventListener('keyup', event => {
        if (event.key === 'Enter') { //event.key gibt uns als String zurück welche Taste gedruckt wurde
            search();
        }
    });
    
}

if (document.readyState === "loading") {
    // Dokument lädt noch
    document.addEventListener("DOMContentLoaded", main);
} else {
    // Dokument wurde schon geladen
    main();
}
