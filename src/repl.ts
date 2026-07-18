import * as readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { getCommands } from './command_registry.js';

export function cleanInput(input: string) : string[] {
  return input.trim().toLowerCase().split(/\s+/).filter((word) => word.length > 0);
}

export function startREPL() {
  const rl = readline.createInterface({
    input: stdin,
    output: stdout,
    prompt: "Pokedex >"
  });
  rl.prompt();
  rl.on("line", (input) => {
    const words = cleanInput(input);
    if (words.length === 0) {
      rl.prompt();
    }
    else {
      const command = words[0];
      const allCommands = getCommands();
      const callback = allCommands?.[command]?.callback;
      if (callback === undefined) {
        console.log("Unknown command");
      }
      else {
        callback(getCommands());
      }
      rl.prompt();
    }
  });
}
