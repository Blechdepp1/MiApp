// Ohne Erlaubnis für „dauerhaften Speicher“ darf der Browser alle Daten der App löschen
// (Protokoll, PIN, Geräterolle, Dropbox-Anmeldung, KI-Schlüssel), z. B. wenn der Speicher knapp wird.
// Deshalb bittet die App beim Start darum. Chrome entscheidet ohne Rückfrage, installierte Apps
// bekommen die Erlaubnis in der Regel.
export type SpeicherSchutz = 'dauerhaft' | 'unsicher' | 'unbekannt';

type Speicher = Pick<StorageManager, 'persist' | 'persisted'>;

let ergebnis: Promise<SpeicherSchutz> | undefined;

export async function bitteUmDauerhaftenSpeicher(
  speicher: Speicher | undefined = globalThis.navigator?.storage,
): Promise<SpeicherSchutz> {
  if (!speicher?.persist || !speicher.persisted) return 'unbekannt';
  try {
    if (await speicher.persisted()) return 'dauerhaft';
    return (await speicher.persist()) ? 'dauerhaft' : 'unsicher';
  } catch {
    return 'unbekannt';
  }
}

// Einmal pro App-Start fragen, alle weiteren Aufrufe bekommen dasselbe Ergebnis
export function speicherSchutz(): Promise<SpeicherSchutz> {
  ergebnis ??= bitteUmDauerhaftenSpeicher();
  return ergebnis;
}
