import { bitteUmDauerhaftenSpeicher } from './speicherSchutz.ts';

function speicher(schon: boolean, erlaubt: boolean) {
  const persist = vi.fn(async () => erlaubt);
  return { persisted: async () => schon, persist };
}

describe('Dauerhafter Speicher', () => {
  it('fragt nicht erneut, wenn die Erlaubnis schon besteht', async () => {
    const s = speicher(true, false);
    expect(await bitteUmDauerhaftenSpeicher(s)).toBe('dauerhaft');
    expect(s.persist).not.toHaveBeenCalled();
  });

  it('bittet um dauerhaften Speicher', async () => {
    expect(await bitteUmDauerhaftenSpeicher(speicher(false, true))).toBe('dauerhaft');
    expect(await bitteUmDauerhaftenSpeicher(speicher(false, false))).toBe('unsicher');
  });

  it('kommt ohne Storage-API und bei Fehlern zurecht', async () => {
    expect(await bitteUmDauerhaftenSpeicher(undefined)).toBe('unbekannt');
    const kaputt = {
      persisted: async () => {
        throw new Error('nicht erlaubt');
      },
      persist: async () => true,
    };
    expect(await bitteUmDauerhaftenSpeicher(kaputt)).toBe('unbekannt');
  });
});
