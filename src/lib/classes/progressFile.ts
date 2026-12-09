/**
 * A backup of the teacher's progress, as a file they can keep: their Classes
 * and how many times each Creature has arrived for each one (the Collection).
 *
 * Plain data, free of storage and state, so the rules are easy to test;
 * `classes.svelte.ts` reads and writes what this describes.
 *
 * Only progress is kept. The Creatures out in a Scene right now, Notes, the
 * Timer and the settings belong to the Session or the room, not to the
 * backup.
 */

import { cleanName, parseClassList, type ClassList } from "./classList";

export const PROGRESS_FORMAT = "shy-safari-progress";
export const PROGRESS_VERSION = 1;

/** Arrivals by `sceneId:slug`, as `sightings.svelte.ts` keeps them. */
export type SightingCounts = Record<string, number>;

export interface ProgressClass {
  id: string;
  name: string;
  sightings: SightingCounts;
}

export interface ProgressFile {
  format: typeof PROGRESS_FORMAT;
  version: typeof PROGRESS_VERSION;
  createdAt: string;
  currentId: string;
  classes: ProgressClass[];
}

/** Whatever was saved, keeping only whole, positive counts. */
export function parseSightings(saved: unknown): SightingCounts {
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
  const counts: SightingCounts = {};
  for (const [key, count] of Object.entries(saved)) {
    if (Number.isSafeInteger(count) && count > 0) counts[key] = count;
  }
  return counts;
}

export function buildProgressFile(
  list: ClassList,
  sightingsOf: (classId: string) => SightingCounts,
  now: Date,
): ProgressFile {
  return {
    format: PROGRESS_FORMAT,
    version: PROGRESS_VERSION,
    createdAt: now.toISOString(),
    currentId: list.currentId,
    classes: list.classes.map(({ id, name }) => ({
      id,
      name,
      sightings: parseSightings(sightingsOf(id)),
    })),
  };
}

/** The backup in `text`, or null if it is not one this app can restore. */
export function parseProgressFile(text: string): ProgressFile | null {
  let saved: unknown;
  try {
    saved = JSON.parse(text);
  } catch {
    return null;
  }
  if (!saved || typeof saved !== "object") return null;
  const file = saved as Partial<ProgressFile>;
  if (file.format !== PROGRESS_FORMAT || file.version !== PROGRESS_VERSION)
    return null;
  const list = parseClassList(file);
  if (!list) return null;
  const seen = new Set<string>();
  const classes = (list.classes as Partial<ProgressClass>[]).flatMap(
    ({ id, name, sightings }) => {
      // An id ends up inside a storage key, so only the kind the app makes.
      if (!id || !/^[a-z0-9]{1,40}$/i.test(id) || seen.has(id)) return [];
      seen.add(id);
      return [
        {
          id,
          name: cleanName(name ?? ""),
          sightings: parseSightings(sightings),
        },
      ];
    },
  );
  if (classes.length === 0) return null;
  const createdAt =
    typeof file.createdAt === "string" && !isNaN(Date.parse(file.createdAt))
      ? file.createdAt
      : "";
  return {
    format: PROGRESS_FORMAT,
    version: PROGRESS_VERSION,
    createdAt,
    currentId: seen.has(list.currentId) ? list.currentId : classes[0].id,
    classes,
  };
}

/** `shy-safari-backup-2026-12-08.json`, by the teacher's own calendar. */
export function progressFileName(now: Date): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `shy-safari-backup-${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}.json`;
}

/**
 * The year whose pre-holiday backup reminder is due on `day` (a local
 * `YYYY-MM-DD`), or null outside the first of December to Christmas Day.
 */
export function backupReminderYear(day: string | null): string | null {
  const match = /^(\d{4})-12-(\d{2})$/.exec(day ?? "");
  return match && Number(match[2]) <= 25 ? match[1] : null;
}

/** How long after a restore the teacher can still take it back. */
export const RESTORE_UNDO_MS = 10 * 60_000;

/** Whether a restore made at `restoredAt` can still be undone at `now`. */
export function canUndoRestore(
  restoredAt: number | null,
  now: number | null,
): boolean {
  if (restoredAt === null || now === null) return false;
  // A clock set back since then must not keep the offer open for ever.
  return now >= restoredAt && now - restoredAt < RESTORE_UNDO_MS;
}
