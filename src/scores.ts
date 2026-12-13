/**
 * Sheet music lives in `content/scores/` as `<song-slug>--<version>.<ext>`,
 * e.g. `such-times--solo-vocal.pdf` and `such-times--solo-vocal.musicxml`.
 * Files sharing a slug and version are one score, offered in each format.
 */

export const SCORE_FORMATS = ['pdf', 'musicxml'] as const;
export type ScoreFormat = (typeof SCORE_FORMATS)[number];

export interface Score {
  /** The version part of the filename, e.g. `solo-vocal`. */
  version: string;
  /** Asset URL for each format present. */
  files: Partial<Record<ScoreFormat, string>>;
}

export function parseScorePath(
  path: string,
): { slug: string; version: string; format: ScoreFormat } | undefined {
  const filename = path.split('/').pop() ?? path;
  const match = filename.match(/^([a-z0-9-]+?)--([a-z0-9-]+)\.([a-z]+)$/i);
  if (!match) return undefined;
  const format = match[3].toLowerCase() as ScoreFormat;
  if (!SCORE_FORMATS.includes(format)) return undefined;
  return { slug: match[1], version: match[2], format };
}

/** Group `{ path: url }` asset entries into scores per song slug, sorted by version. */
export function groupScores(urlsByPath: Record<string, string>): Record<string, Score[]> {
  const bySlug: Record<string, Map<string, Score>> = {};
  for (const [path, url] of Object.entries(urlsByPath)) {
    const parsed = parseScorePath(path);
    if (!parsed) continue;
    const versions = (bySlug[parsed.slug] ??= new Map());
    let score = versions.get(parsed.version);
    if (!score) {
      score = { version: parsed.version, files: {} };
      versions.set(parsed.version, score);
    }
    score.files[parsed.format] = url;
  }
  return Object.fromEntries(
    Object.entries(bySlug).map(([slug, versions]) => [
      slug,
      [...versions.values()].sort((a, b) => a.version.localeCompare(b.version)),
    ]),
  );
}
