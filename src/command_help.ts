import { State } from './state.js';

export async function commandHelp(state: State) {
  console.log("Welcome to the Pokedex!");
  console.log("Usage:\n")

  Object.values(state.commands).forEach((command) => {
    console.log(`${command.name}: ${command.description}`);
  });
}
