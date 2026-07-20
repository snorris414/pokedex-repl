import { State } from './state.js';
import { Pokemon } from './pokeapi.js';

export async function commandCatch(state: State, ...args: string[]) {
  if (args.length === 0) {
    throw new Error("Provide a pokemon name for the catch command");
  }
  const pokemonName = args[0];
  let pokemon: Pokemon;
  if (state.pokemoncache[pokemonName] !== undefined) {
    pokemon = state.pokemoncache[pokemonName];
  }
  else if (state.pokedex[pokemonName] !== undefined) {
    pokemon = state.pokedex[pokemonName];
  }
  else {
    pokemon = await state.pokeapi.fetchPokemon(pokemonName);
  }

  const successRate = exponentialDecay(pokemon.base_experience);
  const random = Math.random();

  console.log(`Throwing a Pokeball at ${pokemonName}...`);
  if (random <= successRate) {
    console.log(`${pokemonName} was caught!`);
    state.pokedex[pokemonName] = pokemon;
    delete state.pokemoncache[pokemonName];
  }
  else {
    console.log(`${pokemonName} escaped!`);
    state.pokemoncache[pokemonName] = pokemon;
  }
}

// Add a bit of extra randomness to success chance
function exponentialDecay(value: number) {
  const decayFactor = getRandomInclusive(0.003, 0.005);
  return Math.exp(-decayFactor * value);
}

function getRandomInclusive(min: number, max: number, decimals: number = 3) {
  const factor = Math.pow(10, decimals);

  const scaledMin = Math.ceil(min * factor);
  const scaledMax = Math.floor(max * factor);

  const randomInt = Math.floor(Math.random() * (scaledMax - scaledMin + 1) + scaledMin);

  return parseFloat((randomInt / factor).toFixed(decimals));
}
