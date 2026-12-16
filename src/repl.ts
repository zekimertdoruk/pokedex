import { getCommands , initState } from "./state.js";

export function cleanInput(input: string): string[] {
  return input.trim().toLowerCase().split(" ").filter((value) => value != "");
}

export function startREPL() {
  const state = initState();
  state.readline.prompt();
  state.readline.on("line",(input:string) => {
    const cleanedInput = cleanInput(input);
    if(cleanedInput.length == 0){
      state.readline.prompt();
      return;
    }
    if (Object.hasOwn(getCommands(),cleanedInput[0])){
      getCommands()[cleanedInput[0]].callback(state);
    }
    else{
      console.log("Unknown command");
    }
    state.readline.prompt();
  });
}