export class EntryError extends Error {
  constructor(reason: string) {
    super(`entry: ${reason}`);
    this.name = "EntryError";
  }
}

export function isEntryError(err: unknown): err is EntryError {
  return err instanceof EntryError;
}
