import type { State } from "./state.js";

export async function commandHelp(state: State) {
  console.log("Welcome to the Pokedex!");
  console.log("Usage:");
  console.log();
  for(let command in state.commands){
    console.log(command + ": "+ state.commands[command].description);
  }
}