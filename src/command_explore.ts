import type { State } from "./state.js";

export async function commandExplore(state: State,locationName: string) {
  if(!locationName){
    throw Error("location name not provided");
  }
  const location = await state.pokeapi.fetchLocation(locationName);
  console.log("Exploring " + locationName +"...");
  console.log("Found Pokemon:");
  for(const pokemon_encounter of location.pokemon_encounters){
    console.log(" - " + pokemon_encounter.pokemon.name);
  }
}