import { State } from './state.js';

export async function commandExplore(state: State, ...args: string[]) {
  if (args.length === 0) {
    throw new Error("Provide a location-area name for the explore command");
  }
  const locationAreaName = args[0];
  const location = await state.pokeapi.fetchLocation(locationAreaName);
  const pokemonList = location.pokemon_encounters.map((item) => item.pokemon.name);
  console.log(`Exploring ${locationAreaName}`);

  if (pokemonList.length === 0) {
    console.log("No pokemon found");
  }
  else {
    console.log("Found Pokemon:")
    for (const pokeName of pokemonList) {
      console.log(` - ${pokeName}`);
    }
  }
}
