export type CacheEntry<T> = {
  createdAt: number;
  val: T;
}

export class Cache {
  #cache: Map<string, CacheEntry<any>>;
  #reapIntervalId: NodeJS.Timeout | undefined;
  #interval: number;

  constructor(interval: number) {
    this.#cache = new Map<string, CacheEntry<any>>();
    this.#reapIntervalId = undefined;
    this.#interval = interval;

    this.#startReapLoop();
  }

  add<T>(key: string, val: T) {
    const entry: CacheEntry<T> = {
      createdAt: Date.now(),
      val: val,
    }

    this.#cache.set(key, entry);
  }

  get<T>(key: string): T | undefined {
    const cacheEntry: CacheEntry<T> | undefined = this.#cache.get(key);
    if (cacheEntry !== undefined) {
      return cacheEntry.val;
    }
    return undefined;
  }

  #reap() {
    const expiryDate = Date.now() - this.#interval;
    for (const [key, value] of this.#cache) {
      if (value.createdAt < expiryDate) {
        this.#cache.delete(key);
      }
    }
  }

  #startReapLoop() {
    this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval);
  }

  stopReapLoop() {
    clearInterval(this.#reapIntervalId);
    this.#reapIntervalId = undefined;
  }
}
