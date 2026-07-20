import { State } from './state.js';

export function cleanInput(input: string): string[] {
  return input.trim().toLowerCase().split(/\s+/).filter((word) => word.length > 0);
}

export async function startREPL(state: State) {
  state.rl.prompt();
  state.rl.on("line", async (input) => {
    const words = cleanInput(input);
    if (words.length >= 0) {
      const command = words[0];
      const args = words.slice(1);
      const callback = state.commands[command]?.callback;
      if (callback === undefined) {
        console.log("Unknown command");
      }
      else {
        try {
          await callback(state, ...args);
        } catch (err) {
          if (err instanceof Error) {
            console.log(`An error occurred executing your command: ${err.message}`);
          }
        }
      }
    }
    state.rl.prompt();
  });
}
