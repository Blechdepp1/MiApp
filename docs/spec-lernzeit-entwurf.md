# Entwurf: Lernzeit hinter den Punkten

Status: **Entwurf** (17.11.2026), noch kein Code.
Grundlage: [SPEC.md](../SPEC.md) (Belohnungen, Ereignis-Protokoll), `src/belohnung/lernzeit.ts`, `src/belohnung/werte.ts`.

## Ziel

Milena behält ihre Punkte. Die Punkte kommen gut an, und daran ändert sich für sie nichts. Die Eltern sehen zusätzlich, wie viel echte Lernzeit hinter den Punkten steckt. Beispiel: „Kino kostet 600 Punkte, dafür hat sie mindestens 60 Minuten gelernt.“

## Was es heute schon gibt

- **Eltern → Belohnungen:** Neben jeder Belohnung steht eine Schätzung wie „≈ 65 Min. Lernzeit“. Darunter steht der Satz „Lernzeit gemessen aus N Runden: etwa X Punkte pro Minute.“
- **Wochenübersicht:** Sie zeigt die Lernminuten der letzten 7 Tage.
- **Messung:** Jede Antwort hat einen Zeitstempel. Eine Runde dauert von der ersten Antwort bis „Runde beendet“, mindestens 1 und höchstens 30 Minuten. Die Rate ist „alle Lernpunkte geteilt durch alle Minuten“.

Damit lässt sich die Zeit auch **rückwirkend** für alles bestimmen, was Milena bisher gemacht hat. Dafür brauchen wir keine neuen Daten.

## Warum die heutige Zahl kein „mindestens“ ist

1. **Sie ist ein Durchschnitt.** In etwa der Hälfte der Fälle steckt hinter 600 Punkten weniger Zeit als angezeigt.
2. **Die Punkte pro Minute schwanken stark.** Eine Runde bringt 10 Punkte Grundwert, 2 je Richtige und 5 für jedes „verbessert“, also für ein früher falsches Wort, das jetzt sitzt. Eine Runde mit vielen Verbesserungen bringt in derselben Zeit fast doppelt so viele Punkte. Wird Milena schneller und sicherer, steigt die Rate. Dieselben 600 Punkte stehen dann für weniger Zeit.
3. **Nicht alle Punkte sind Lernzeit.** Für Tests und Klassenarbeiten gibt es 20, 30 oder 50 Punkte, aber keine Übungsminuten.
4. **Die Messung ist grob.** Die Zeit vor der ersten Antwort fehlt. Eine Pause von 25 Minuten mitten in der Runde zählt dagegen voll.

## Vorschlag

Für Milena bleibt alles, wie es ist. Minuten sieht sie nicht. Sonst würde sich Trödeln lohnen. Punkte gibt es weiter für richtige Antworten und Verbesserungen, also für Einsatz.

### Z1 Lernminuten genauer messen

- Pro Runde zählt die **aktive Zeit**. Das ist die Summe der Abstände zwischen zwei Antworten, jeder Abstand höchstens 2 Minuten. Eine längere Pause zählt also nur 2 Minuten.
- Für die erste Aufgabe einer Runde gibt es pauschal 30 Sekunden, weil sie die Anweisung liest oder anhört.
- Die Messung gilt für Englisch, Deutsch und Mathe gleich und rückwirkend für alle bisherigen Runden.
- Die Wochenübersicht nutzt dieselbe Messung.

### Z2 Zeit hinter jeder Einlösung (Punktekonto mit Minuten)

Jede Runde bringt Punkte **und** Minuten. Beim Einlösen gibt Milena ihre ältesten Punkte zuerst aus. So weiß die App genau, wie viel Lernzeit hinter genau diesen 600 Punkten steckt, ohne Durchschnitt und ohne feste Rate.

- Der Tagesziel-Bonus gehört zu der Runde, mit der sie das Tagesziel erreicht.
- Punkte für Tests und Klassenarbeiten haben keine Minuten und werden getrennt ausgewiesen.
- **Eltern → Einlösungen** zeigt dann zum Beispiel:
  > 🎬 Kino · 600 Punkte · **dahinter 71 Min. Lernzeit** in 14 Runden an 6 Tagen (davon 50 Punkte für die Englischarbeit)

Das ist die belastbare Zahl. Sie zeigt nach jeder Einlösung, was wirklich passiert ist.

### Z3 Belohnungen in Minuten festlegen

Unter **Eltern → Belohnungen** kann jede Belohnung zusätzlich eine **Mindest-Lernzeit** bekommen, z. B. „Kino: mindestens 60 Min.“

- Die App schlägt dazu einen Preis vor: Mindestzeit mal Punkte pro Minute der **zügigen** Runden, aufgerundet auf 50. Zügige Runden sind die schnelleren 20 % der letzten 30 Runden. Mit dieser Rate liegt die echte Zeit in etwa 8 von 10 Fällen über der Mindestzeit, im Schnitt deutlich darüber.
- Die Eltern können den Vorschlag übernehmen oder einen eigenen Preis eintragen.
- Die Anzeige lautet z. B. „Kino · 750 Punkte · mindestens 60 Min., meist etwa 80 Min.“
- **Preise ändern sich nie von selbst.** Wird Milena schneller, erscheint nur ein Hinweis für die Eltern: „Kino entspricht zurzeit etwa 52 Min., unter eurer Mindestzeit von 60 Min.“ Die Eltern entscheiden dann. Wird ein Preis erhöht, sollte Milena das vorher erfahren und nicht beim Einlösen merken.

#### Beispiel mit der Startschätzung (9 Punkte pro Minute)

Diese Zahlen sind Annahmen, solange wir Milenas echte Rate nicht kennen.

| Belohnung | Mindestzeit | Preisvorschlag | im Schnitt |
| --- | --- | --- | --- |
| Eis | 20 Min. | 250 Punkte | ≈ 28 Min. |
| Kino | 60 Min. | 750 Punkte | ≈ 83 Min. |
| Ausflug | 120 Min. | 1450 Punkte | ≈ 160 Min. |

Annahme für zügige Runden: etwa 12 Punkte pro Minute.

### Bewusst nicht vorgesehen: harte Garantie

Man könnte das Einlösen sperren, bis wirklich 60 Minuten hinter den Punkten stecken. Das ist nicht empfohlen. Milena hätte dann genug Punkte und dürfte trotzdem nicht einlösen, aus einem Grund, den sie nicht sieht. Das widerspricht dem Grundsatz „verdiente Punkte gehören ihr“. Z2 zeigt den Eltern ohnehin jedes Mal die echte Zeit.

## Aufwand

| Teil | Umfang | Was sich ändert |
| --- | --- | --- |
| Z1 | klein | `lernzeit.ts`, Wochenübersicht. Keine neuen Ereignisse, Dropbox-Format unverändert. |
| Z2 | mittel | Neue Auswertung „Punktekonto“ in `belohnung/`, Anzeige in `Einloesungen.tsx`. |
| Z3 | klein bis mittel | Optionales Feld `minuten` in `belohnungen.json`, Preisvorschlag und Hinweis in `BelohnungenVerwalten.tsx`. |

Alles läuft zuerst in die Vorschau, wie immer.

## Offene Fragen an die Eltern

1. Reicht „in der Regel mindestens“ (Z3 mit Z2 als Nachweis), oder soll es eine harte Garantie sein?
2. Sollen Punkte für Tests und Klassenarbeiten beim Zeitvergleich mitzählen oder getrennt bleiben? Vorschlag: getrennt.
3. Sollen die bestehenden Belohnungen gleich eine Mindestzeit bekommen und die Preise danach angepasst werden? Oder erst einmal nur anzeigen und beobachten?
4. Welche Zahl steht unter **Eltern → Belohnungen** bei „etwa X Punkte pro Minute“? Damit lassen sich die Beispielpreise oben an Milenas echte Rate anpassen.
