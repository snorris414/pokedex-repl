import { Cache } from './pokecache.js'

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private static readonly locationAreaURL = `${PokeAPI.baseURL}/location-area`;
  private static readonly pokemonURL = `${PokeAPI.baseURL}/pokemon`;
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
      if (resp.status === 404) {
        console.log("Could not find location-areas.");
      }
      else if (err instanceof Error) {
        console.log(`An error occurred when retrieving locations: ${err.message}`);
      }
      throw err;
    }
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const fetchURL = `${PokeAPI.locationAreaURL}/${locationName}`;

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
      if (resp.status === 404) {
        console.log(`Could not find location by name: ${locationName}`);
      }
      else if (err instanceof Error) {
        console.log(`An error occurred retrieving location ${locationName}: ${err.message}`);
      }
      throw err;
    }
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const fetchURL = `${PokeAPI.pokemonURL}/${pokemonName}`;

    const cacheEntry: Pokemon | undefined = this.#cache.get(fetchURL);
    if (cacheEntry !== undefined) {
      return cacheEntry;
    }

    const resp: Response = await fetch(fetchURL, {
      method: "GET",
    });

    try {
      const pokemon = (await resp.json()) as Pokemon;
      this.#cache.add(fetchURL, pokemon);
      return pokemon;
    } catch (err) {
      if (resp.status === 404) {
        console.log(`Could not find pokemon with name: ${pokemonName}`);
      }
      else if (err instanceof Error) {
        console.log(`An error occurred retrieving pokemon information for ${pokemonName}: err.message`);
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

export type Pokemon = {
  id: number
  name: string
  base_experience: number
  height: number
  is_default: boolean
  order: number
  weight: number
  abilities: Array<{
    is_hidden: boolean
    slot: number
    ability: {
      name: string
      url: string
    }
  }>
  forms: Array<{
    name: string
    url: string
  }>
  game_indices: Array<{
    game_index: number
    version: {
      name: string
      url: string
    }
  }>
  held_items: Array<{
    item: {
      name: string
      url: string
    }
    version_details: Array<{
      rarity: number
      version: {
        name: string
        url: string
      }
    }>
  }>
  location_area_encounters: string
  moves: Array<{
    move: {
      name: string
      url: string
    }
    version_group_details: Array<{
      level_learned_at: number
      version_group: {
        name: string
        url: string
      }
      move_learn_method: {
        name: string
        url: string
      }
      order: number
    }>
  }>
  species: {
    name: string
    url: string
  }
  sprites: {
    back_default: string
    back_female: any
    back_shiny: string
    back_shiny_female: any
    front_default: string
    front_female: any
    front_shiny: string
    front_shiny_female: any
    other: {
      dream_world: {
        front_default: string
        front_female: any
      }
      home: {
        front_default: string
        front_female: any
        front_shiny: string
        front_shiny_female: any
      }
      "official-artwork": {
        front_default: string
        front_shiny: string
      }
      showdown: {
        back_default: string
        back_female: any
        back_shiny: string
        back_shiny_female: any
        front_default: string
        front_female: any
        front_shiny: string
        front_shiny_female: any
      }
    }
    versions: {
      "generation-i": {
        "red-blue": {
          back_default: string
          back_gray: string
          front_default: string
          front_gray: string
        }
        yellow: {
          back_default: string
          back_gray: string
          front_default: string
          front_gray: string
        }
      }
      "generation-ii": {
        crystal: {
          back_default: string
          back_shiny: string
          front_default: string
          front_shiny: string
        }
        gold: {
          back_default: string
          back_shiny: string
          front_default: string
          front_shiny: string
        }
        silver: {
          back_default: string
          back_shiny: string
          front_default: string
          front_shiny: string
        }
      }
      "generation-iii": {
        emerald: {
          front_default: string
          front_shiny: string
        }
        "firered-leafgreen": {
          back_default: string
          back_shiny: string
          front_default: string
          front_shiny: string
        }
        "ruby-sapphire": {
          back_default: string
          back_shiny: string
          front_default: string
          front_shiny: string
        }
      }
      "generation-iv": {
        "diamond-pearl": {
          back_default: string
          back_female: any
          back_shiny: string
          back_shiny_female: any
          front_default: string
          front_female: any
          front_shiny: string
          front_shiny_female: any
        }
        "heartgold-soulsilver": {
          back_default: string
          back_female: any
          back_shiny: string
          back_shiny_female: any
          front_default: string
          front_female: any
          front_shiny: string
          front_shiny_female: any
        }
        platinum: {
          back_default: string
          back_female: any
          back_shiny: string
          back_shiny_female: any
          front_default: string
          front_female: any
          front_shiny: string
          front_shiny_female: any
        }
      }
      "generation-v": {
        "black-white": {
          animated: {
            back_default: string
            back_female: any
            back_shiny: string
            back_shiny_female: any
            front_default: string
            front_female: any
            front_shiny: string
            front_shiny_female: any
          }
          back_default: string
          back_female: any
          back_shiny: string
          back_shiny_female: any
          front_default: string
          front_female: any
          front_shiny: string
          front_shiny_female: any
        }
      }
      "generation-vi": {
        "omegaruby-alphasapphire": {
          front_default: string
          front_female: any
          front_shiny: string
          front_shiny_female: any
        }
        "x-y": {
          front_default: string
          front_female: any
          front_shiny: string
          front_shiny_female: any
        }
      }
      "generation-vii": {
        icons: {
          front_default: string
          front_female: any
        }
        "ultra-sun-ultra-moon": {
          front_default: string
          front_female: any
          front_shiny: string
          front_shiny_female: any
        }
      }
      "generation-viii": {
        icons: {
          front_default: string
          front_female: any
        }
      }
    }
  }
  cries: {
    latest: string
    legacy: string
  }
  stats: Array<{
    base_stat: number
    effort: number
    stat: {
      name: string
      url: string
    }
  }>
  types: Array<{
    slot: number
    type: {
      name: string
      url: string
    }
  }>
  past_types: Array<{
    generation: {
      name: string
      url: string
    }
    types: Array<{
      slot: number
      type: {
        name: string
        url: string
      }
    }>
  }>
  past_abilities: Array<{
    generation: {
      name: string
      url: string
    }
    abilities: Array<{
      ability: any
      is_hidden: boolean
      slot: number
    }>
  }>
};
