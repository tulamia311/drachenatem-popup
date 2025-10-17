# ZutatenZirkus - Drachenatem-Curry - Popup!

Ein Rezeptprojekt mit interaktivem Popup-Fenster für Allergene-Informationen.

## Projektbeschreibung

Diese Webseite zeigt das Rezept "Drachenatem-Curry" und demonstriert die Verwendung von Popup-Overlays mit JavaScript. Das Projekt zeigt, wie man mit `classList.toggle()` interaktive Elemente steuert und mit CSS-Positionierung (position, z-index) arbeitet.

## Popup-Funktionalität

### Features
- **Info-Icon (ⓘ)**: Klickbares Icon neben dem Rezepttitel
- **Overlay**: Halbtransparenter Hintergrund (rgba mit 60% Deckkraft)
- **Popup-Box**: Zentrierte weiße Box mit Allergene-Liste
- **Schließen-Button (✕)**: Oben rechts in der Box
- **Klick außerhalb**: Schließt das Popup ebenfalls

### CSS-Techniken
- **position: fixed** - Overlay fixiert über gesamtem Viewport
- **z-index: 1000** - Popup schwebt über allen anderen Elementen
- **display: none/flex** - Toggle-Sichtbarkeit
- **Animation** - Sanftes Einblenden mit `popupSlideIn`

### JavaScript mit classList.toggle()
```javascript
// Info-Icon öffnet das Popup
allergenInfo.addEventListener('click', function() {
    allergenPopup.classList.toggle('active');
});

// Schließen-Button schließt das Popup
closePopup.addEventListener('click', function() {
    allergenPopup.classList.toggle('active');
});

// Klick auf Overlay schließt das Popup
allergenPopup.addEventListener('click', function(event) {
    if (event.target === allergenPopup) {
        allergenPopup.classList.toggle('active');
    }
});
```

### Allergene-Liste
- Chili (Stufe: Inferno)
- Ingwer
- Kokosmilch
- Knoblauch
- Mut
- Drachenenergie (vermutlich Spuren enthalten)

## Array-Struktur

- **Drei synchrone Arrays**: `zutaten[]`, `mengen[]`, `einheiten[]`
- **Index-Zuordnung**: Gleiche Indizes gehören zur selben Zutat zusammen
- **Strukturierte Datenhaltung**: Jede Zutat besteht aus Name, Menge und Einheit

## Berechnungsfunktion

- **Automatische Berechnung**: Zutatenmenge wird mit Portionszahl multipliziert
- **Console-Ausgabe**: Ergebnisse werden in der Browser-Konsole angezeigt

## Prüfungsfunktion

- **Eingabevalidierung**: Prüfung ob Portionsmenge > 0
- **if-else-Logik**: Unterschiedliche Behandlung für gültige/ungültige Eingaben
- **Fehlerbehandlung**: Alert-Meldung bei ungültigen Werten
- **Robuster Code**: Verhindert sinnlose Berechnungen

## Funktionsweise

**Bei gültigen Eingaben (portionsmenge > 0):**
- Berechnung wird durchgeführt
- Ergebnisse in der Konsole ausgegeben

**Bei ungültigen Eingaben (portionsmenge ≤ 0):**
- Alert-Meldung: "Fehler: Die Portionsmenge muss größer als 0 sein!"
- Keine Berechnung wird durchgeführt

## Technische Hinweise

### Favicon 404-Fehler
**Problem:** Browser-Konsole zeigt "GET favicon.ico 404 (Not Found)" Fehler

**Ursache:** Browser sucht automatisch nach einem Website-Icon, das nicht vorhanden ist

**Lösung:** Hinzufügung von `<link rel="icon" href="data:,">` im HTML-Head verhindert die Favicon-Anfrage

**Auswirkung:** Dieser Fehler beeinträchtigt die JavaScript-Funktionalität nicht - er ist rein kosmetisch

