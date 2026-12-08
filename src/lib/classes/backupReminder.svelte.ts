/**
 * A nudge to download a backup before the December break, when a school
 * laptop is most likely to be wiped or swapped.
 *
 * Due from the first of December to Christmas Day, every year, until the
 * teacher has had the backup buttons in Settings in front of them. Kept for
 * this computer rather than per Class, like the new-Scene flags
 * (`newScenes.svelte.ts`): it is the teacher who has seen them.
 */

import { browser } from "$app/environment";
import { backupReminderYear } from "./progressFile";

const STORAGE_KEY = "class-noise-level:backup-reminder-seen";

function load(): string | null {
  if (!browser) return null;
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

class BackupReminder {
  /** The year whose reminder the teacher has already seen. */
  #seen = $state<string | null>(load());

  due(day: string | null): boolean {
    const year = backupReminderYear(day);
    return year !== null && year !== this.#seen;
  }

  /** The backup buttons have just been on screen. */
  markSeen(day: string | null) {
    const year = backupReminderYear(day);
    if (year === null || year === this.#seen) return;
    this.#seen = year;
    try {
      localStorage.setItem(STORAGE_KEY, year);
    } catch {
      // Browsing privately: the flag goes for now, and comes back on refresh.
    }
  }
}

export const backupReminder = new BackupReminder();
