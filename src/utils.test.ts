import { describe, expect, it } from 'vitest';
import { formatBand, songBand } from './utils';

describe('songBand', () => {
  it('starts from the program band and adds the song’s players', () => {
    expect(songBand({ guitar: 'Quinn' }, { piano: 'Mauricio', violin: 'Viv' })).toEqual([
      ['guitar', 'Quinn'],
      ['piano', 'Mauricio'],
      ['violin', 'Viv'],
    ]);
  });

  it('lets a song replace or drop a default player', () => {
    expect(songBand({ guitar: 'Quinn' }, { guitar: 'Sam' })).toEqual([['guitar', 'Sam']]);
    expect(songBand({ guitar: 'Quinn' }, { guitar: '' })).toEqual([]);
  });

  it('handles missing bands', () => {
    expect(songBand(undefined, undefined)).toEqual([]);
  });
});

describe('formatBand', () => {
  it('lists name and instrument', () => {
    expect(formatBand([['guitar', 'Quinn'], ['violin', 'Viv']])).toBe('Quinn (guitar), Viv (violin)');
  });
});
