import type { State } from "./state.js";

export async function commandMap(state: State) {
  const locations = await state.pokeapi.fetchLocations(state.nextLocationsURL);
  const results = locations.results;
  for(let result of results){
    console.log(result.name);
  }
  
  state.nextLocationsURL = locations.next;
  state.prevLocationsURL = locations.previous ?? "https://pokeapi.co/api/v2/location-area?offset=0&limit=20";
}