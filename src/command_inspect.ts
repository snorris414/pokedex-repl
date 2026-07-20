import { State } from './state.js';

export async function commandInpect(state: State, ...args: string[]) {
  if (args.length === 0) {
    throw new Error("Provide a pokemon name for the inspect command");
  }
  const pokemonName = args[0];
  const pokemon = state.pokedex[pokemonName];
  if (pokemon === undefined) {
    console.log(`you have not caught ${pokemonName} yet`);
  }
  else {
    console.log(`Name: ${pokemonName}`);
    console.log(`Height: ${pokemon.height}`)
    console.log(`Height: ${pokemon.weight}`)

    console.log("Stats:")
    for (const stat of pokemon.stats) {
      console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
    }

    console.log("Types:");
    for (const type of pokemon.types) {
      console.log(`  - ${type.type.name}`);
    }
  }
}
