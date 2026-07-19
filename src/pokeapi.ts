import { Cache } from './pokecache.js'

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private static readonly locationAreaURL = `${PokeAPI.baseURL}/location-area`;
  #cache: Cache;

  constructor() {
    this.#cache = new Cache(300_000);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const fetchURL = pageURL ? pageURL : `${PokeAPI.locationAreaURL}?limit=20`;

    const cacheEntry: ShallowLocations | undefined = this.#cache.get(fetchURL);
    if (cacheEntry !== undefined) {
      return cacheEntry;
    }

    const resp: Response = await fetch(fetchURL, {
      method: "GET",
    });

    try {
      const locations = (await resp.json()) as ShallowLocations;
      this.#cache.add(fetchURL, locations);
      return locations;
    } catch (err) {
      if (err instanceof Error) {
        console.log(`An error occurred when retrieving locations: ${err.message}`);
      }
      throw err;
    }
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const fetchURL = `${PokeAPI.locationAreaURL}/locationName`;

    const cacheEntry: Location | undefined = this.#cache.get(fetchURL);
    if (cacheEntry !== undefined) {
      return cacheEntry;
    }

    const resp: Response = await fetch(fetchURL, {
      method: "GET",
    });

    try {
      const location = (await resp.json()) as Location;
      this.#cache.add(fetchURL, location);
      return location;
    } catch (err) {
      if (err instanceof Error) {
        console.log(`An error occurred retrieving location ${locationName}: ${err.message}`);
      }
      throw err;
    }
  }
}

export type ShallowLocations = {
  count: number
  next: string
  previous: string | null;
  results: Array<{
    name: string
    url: string
  }>
};

export type Location = {
  encounter_method_rates: Array<{
    encounter_method: {
      name: string
      url: string
    }
    version_details: Array<{
      rate: number
      version: {
        name: string
        url: string
      }
    }>
  }>
  game_index: number
  id: number
  location: {
    name: string
    url: string
  }
  name: string
  names: Array<{
    language: {
      name: string
      url: string
    }
    name: string
  }>
  pokemon_encounters: Array<{
    pokemon: {
      name: string
      url: string
    }
    version_details: Array<{
      encounter_details: Array<{
        chance: number
        condition_values: Array<any>
        max_level: number
        method: {
          name: string
          url: string
        }
        min_level: number
      }>
      max_chance: number
      version: {
        name: string
        url: string
      }
    }>
  }>
};
