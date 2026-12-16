import { type State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input.trim().toLowerCase().split(" ").filter((value) => value != "");
}

export async function startREPL(state:State) {
  state.readline.prompt();

  state.readline.on("line",async (input:string) => {

    const cleanedInput = cleanInput(input);
    if(cleanedInput.length == 0){
      state.readline.prompt();
      return;
    }

    const command = state.commands[cleanedInput[0]];
    
    if (!command){
      console.log("Unknown command");      
      state.readline.prompt();
      return;
    }

    try{
      await command.callback(state,...cleanedInput.slice(1));
    } catch(e){
      console.log(e);
    }

    state.readline.prompt();
  });
}