import type { CLICommand } from "./state.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapBack } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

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
        description: "Get the next page of locations",
        callback: commandMap,
    },
    mapb: {
        name: "mapb",
        description: "Get the previous page of locations",
        callback: commandMapBack,
    },
    explore: {
        name: "explore",
        description: "Explores a location",
        callback: commandExplore,
    },
    catch: {
        name: "catch",
        description: "Attempt to catch a pokemon",
        callback: commandCatch,
    },
    inspect: {
        name: "inspect",
        description: "Inspect a pokemon you have caught",
        callback: commandInspect,
    },
    pokedex: {
        name: "pokedex",
        description: "Lists the pokemon you have caught",
        callback: commandPokedex,
    }
  };
}