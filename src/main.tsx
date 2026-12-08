import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.tsx';
import { IST_VORSCHAU } from './basis/kanal.ts';
import { beobachteInstallation } from './basis/installieren.ts';
import { beobachteSichtbarenBereich } from './basis/sichtbarerBereich.ts';
import { speicherSchutz } from './basis/speicherSchutz.ts';
import { istRueckkehrVonDropbox } from './sync/verbindung.ts';

// Nach der Dropbox-Anmeldung landet man auf der Startadresse: direkt zurück zur Dropbox-Seite
// im Eltern-Bereich (Unterseite steht im Verlauf, siehe ElternBereich.tsx)
if (istRueckkehrVonDropbox()) {
  window.history.replaceState(
    { elternBereich: 'dropbox' },
    '',
    `${window.location.search}#/eltern`,
  );
}

beobachteSichtbarenBereich();
beobachteInstallation();
void speicherSchutz();

if (IST_VORSCHAU) document.title = `🧪 Test – ${document.title}`;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
