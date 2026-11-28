import type { ProgressRecords } from '../services/practice/spacedRepetition';
import type { TrainerStorage } from '../services/storage/trainerStorage';

/** An in-memory TrainerStorage that records what was saved. */
export class MemoryTrainerStorage implements TrainerStorage {
  settings: unknown;
  progress: ProgressRecords;
  saves = 0;

  constructor(settings: unknown = null, progress: ProgressRecords = {}) {
    this.settings = settings;
    this.progress = progress;
  }
  loadSettings() {
    return this.settings;
  }
  saveSettings(settings: object) {
    this.settings = JSON.parse(JSON.stringify(settings));
    this.saves++;
  }
  loadProgress() {
    return { ...this.progress };
  }
  saveProgress(progress: ProgressRecords) {
    this.progress = { ...progress };
  }
}
