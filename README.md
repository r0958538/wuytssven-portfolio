# Sven Wuyts - Developer Portfolio


> English summary: Mobile-first portfolio website built with HTML, CSS, vanilla JS and PHP. "Cozy Terminal" concept. Live at https://wuytssven.be

## Nederlands

Welkom bij de repository van mijn persoonlijke portfolio website. Deze website is gebouwd voor de opleiding Programmeren aan Thomas More.

## Live Demo
De website is live te bekijken op: [https://wuytssven.be](https://wuytssven.be)

## Concept: "Cozy Terminal"
De website combineert de warme, uitnodigende sfeer van een ouderwetse bibliotheek (perkament-kleurig kleurenpalet) met de technische precisie van een developer-omgeving. Met een fullscreen mobiel menu, responsieve layout en subtiele micro-interacties zoals een slapende ASCII-kat in de footer en een dynamische terminal-status.

## Gebruikte Technologieën
* **HTML5:** Semantische structuur (`<header>`, `<main>`, `<section>`, `<figure>`) en toegankelijkheidsattributen (`aria-expanded`, `aria-controls`, `aria-current`, skip-links).
* **CSS3:** Mobile-first ontwerp, Flexbox, CSS Grid, Custom Properties (`:root` variabelen), Fluid Typography (`clamp`), `calc()`, `transform`-gebaseerde animaties en een `position: fixed` fullscreen menu.
* **JavaScript (ES6+):** Modulaire IIFE's in een apart bestand (`js/main.js`) voor hamburger-menu (open/sluiten, Escape-toets, ARIA-status), ASCII-kat idle timer (20s) en formulier-statusmeldingen.
* **PHP:** Formulier validatie en Honeypot security (`mailform.php`).
* **Server:** Apache (via `.htaccess` voor clean URLs).

## Mappenstructuur
* `/css` - Alle styling (`styles.css`, mobile-first met desktop-upgrades in `@media (min-width: 900px)`).
* `/html` - De subpagina's (`about-me.html`, `projects.html`, `internship.html`, `contact.html`, `404.html`).
* `/js` - JavaScript (`main.js` met aparte modules voor navigatie, kat-animatie en contactformulier).
* `/media` - Afbeeldingen, SVG's, achtergrondpatroon en PDF-documenten.

## Nieuw sinds vorige versie
* Mobile-first herstructurering van alle pagina's.
* Hamburger-menu met fullscreen overlay voor mobiel (geen afgesneden knoppen meer).
* Actieve paginamarkering met oranje onderstreping (zowel mobiel als desktop).
* JavaScript opgesplitst per functionaliteit (navigatie, kat, contact) met foutisolatie.
* Relatieve scriptpaden voor probleemloos lokaal testen en hosten.