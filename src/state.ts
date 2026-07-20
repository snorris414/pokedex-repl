import { createInterface, type Interface } from "readline";
import { getCommands } from './command_registry.js';
import { PokeAPI, Pokemon } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  commands: Record<string, CLICommand>;
  rl: Interface;
  pokeapi: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
  pokedex: Record<string, Pokemon>;
  pokemoncache: Record<string, Pokemon>;
}

export function initState(): State {
  const state: State = {
    commands: getCommands(),
    rl: createInterface({
      input: process.stdin,
      output: process.stdout,
      prompt: "Pokedex > "
    }),
    pokeapi: new PokeAPI(),
    nextLocationsURL: null,
    prevLocationsURL: null,
    pokedex: {},
    pokemoncache: {},
  };

  return state;
}
