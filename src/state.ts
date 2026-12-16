import { createInterface, type Interface } from "node:readline";
import { PokeAPI, type Pokemon } from "./pokeapi.js";
import { getCommands } from "./commands.js";
import { stringify } from "node:querystring";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
    readline: Interface,
    commands: Record<string, CLICommand>,
    pokeapi: PokeAPI,
    pokedex: Record<string, Pokemon>,
    nextLocationsURL: string,
    prevLocationsURL: string
}

export function initState():State{
    const rl = createInterface({input:process.stdin,output:process.stdout,prompt:"Pokedex > "});
    const pokeapi = new PokeAPI(300_000);
    return {readline:rl,commands:getCommands(),pokeapi,pokedex:{},nextLocationsURL:"https://pokeapi.co/api/v2/location-area?offset=0&limit=20",prevLocationsURL:""};
}