import type { State } from "./state.js";

export async function commandMapBack(state: State) {
  if(!state.prevLocationsURL){
    console.log("you're on the first page");
    return;
  }

  const locations = await state.pokeapi.fetchLocations(state.prevLocationsURL);
  
  const results = locations.results;
  for(let result of results){
    console.log(result.name);
  }

  state.nextLocationsURL = locations.next;
  state.prevLocationsURL = locations.previous;
}