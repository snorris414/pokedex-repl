import { commandExit } from './command_exit.js';
import { commandHelp } from './command_help.js';
import { commandMap, commandMapB } from './command_map.js';
import { commandExplore } from './command_explore.js';
import { commandCatch } from './command_catch.js';
import { commandInpect } from './command_inspect.js';
import { commandPokedex } from './command_pokedex.js';
import { CLICommand } from './state.js';

export function getCommands(): Record<string, CLICommand> {
  return {
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    map: {
      name: "map",
      description: "Displays the next 20 names of area locations",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Displays the previous 20 names of area locations",
      callback: commandMapB,
    },
    explore: {
      name: "explore",
      description: "Displays a list of pokemon that can be encountered for a given location-area",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Attempt to catch a pokemon. Adds pokemon to your pokedex on success",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "Inspect a pokemon in your pokedex that you've already caught",
      callback: commandInpect,
    },
    pokedex: {
      name: "pokedex",
      description: "Lists all pokemon in your pokedex (those you've caught)",
      callback: commandPokedex,
    },
  };
}
