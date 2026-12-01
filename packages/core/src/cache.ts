/** Tiny LRU cache. Maps are expensive to build and many elements share a size. */
export class LruCache<V> {
  #map = new Map<string, V>();

  constructor(private readonly limit: number) {}

  get size() {
    return this.#map.size;
  }

  getOrCreate(key: string, create: () => V): V {
    const hit = this.#map.get(key);
    if (hit !== undefined) {
      this.#map.delete(key);
      this.#map.set(key, hit);
      return hit;
    }
    const value = create();
    this.#map.set(key, value);
    if (this.#map.size > this.limit) this.#map.delete(this.#map.keys().next().value!);
    return value;
  }

  clear() {
    this.#map.clear();
  }
}
