import { describe, expect, it } from 'vitest';
import { groupScores, parseScorePath } from './scores';

describe('parseScorePath', () => {
  it('splits slug, version and format', () => {
    expect(parseScorePath('/content/scores/such-times--solo-vocal.pdf')).toEqual({
      slug: 'such-times',
      version: 'solo-vocal',
      format: 'pdf',
    });
  });

  it('ignores files without a version or with an unknown format', () => {
    expect(parseScorePath('/content/scores/such-times.pdf')).toBeUndefined();
    expect(parseScorePath('/content/scores/such-times--satb.mscz')).toBeUndefined();
  });
});

describe('groupScores', () => {
  it('pairs formats of the same version and sorts versions', () => {
    const grouped = groupScores({
      '/content/scores/such-times--solo-vocal.pdf': 'a.pdf',
      '/content/scores/such-times--solo-vocal.musicxml': 'a.musicxml',
      '/content/scores/such-times--satb.pdf': 'b.pdf',
      '/content/scores/README.md': 'ignored',
    });
    expect(grouped).toEqual({
      'such-times': [
        { version: 'satb', files: { pdf: 'b.pdf' } },
        { version: 'solo-vocal', files: { pdf: 'a.pdf', musicxml: 'a.musicxml' } },
      ],
    });
  });
});
