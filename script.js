// ZutatenZirkus - Drachenatem JavaScript - Popup!

// Variable für die Portionsmenge
let portionsmenge = 2;

// Arrays für strukturierte Zutatenverwaltung
let zutaten = ["Huhn", "Currypulver", "Kokosmilch", "Ingwer", "Zwiebel", "Reis", "Zitronensaft", "Chili"];
let mengen = [1, 10, 250, 2, 1, 200, 20, 0.5];
let einheiten = ["Stk.", "g", "ml", "g", "Stk.", "g", "ml", "g"];

// Ausgabe der ersten Zutat (Index 0) aus allen Arrays
console.log("=== Erste Zutat (Index 0) ===");
console.log("Zutat: " + zutaten[0]);
console.log("Menge: " + mengen[0]);
console.log("Einheit: " + einheiten[0]);
console.log("Komplett: " + zutaten[0] + " - " + mengen[0] + " " + einheiten[0]);

// for-Schleife: Alle Zutaten formatiert anzeigen
console.log("=== Alle Zutaten mit for-Schleife ===");
for (let i = 0; i < zutaten.length; i++) {
    console.log("Zutat: " + zutaten[i] + " – " + mengen[i] + " " + einheiten[i]);
}

// Zusätzliche Ausgabe: Alle Arrays zur Kontrolle
console.log("=== Vollständige Arrays ===");
console.log("Zutaten-Array:", zutaten);
console.log("Mengen-Array:", mengen);
console.log("Einheiten-Array:", einheiten);
console.log("Anzahl Zutaten:", zutaten.length);

// Alte Variable für Rückwärtskompatibilität
let zutatenMenge = 200;

// Prüfung der Eingabe mit if-else-Anweisung
if (portionsmenge <= 0) {
    // Ungültige Eingabe - Hinweis mit alert()
    alert("Fehler: Die Portionsmenge muss größer als 0 sein!");
} else {
    // Gültige Eingabe - Berechnung und Ausgabe
    let berechneteMenge = zutatenMenge * portionsmenge;

    console.log("Portionsmenge: " + portionsmenge);
    console.log("Zutatenmenge: " + zutatenMenge);
    console.log("Berechnete Portionsmenge: " + berechneteMenge);
}

// Popup-Funktionalität mit classList.toggle()
const allergenInfo = document.getElementById('allergenInfo');
const allergenPopup = document.getElementById('allergenPopup');
const closePopup = document.getElementById('closePopup');

// Info-Icon öffnet das Popup
allergenInfo.addEventListener('click', function() {
    allergenPopup.classList.toggle('active');
    console.log('Popup geöffnet');
});

// Schließen-Button schließt das Popup
closePopup.addEventListener('click', function() {
    allergenPopup.classList.toggle('active');
    console.log('Popup geschlossen');
});

// Klick auf Overlay (außerhalb der Box) schließt das Popup
allergenPopup.addEventListener('click', function(event) {
    if (event.target === allergenPopup) {
        allergenPopup.classList.toggle('active');
        console.log('Popup geschlossen durch Overlay-Klick');
    }
});
