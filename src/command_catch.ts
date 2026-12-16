import type { State } from "./state.js";

export async function commandCatch(state: State,pokemonName: string) {
  if(!pokemonName){
    throw Error("pokemon name not provided");
  }
  const pokemon = await state.pokeapi.fetchPokemon(pokemonName);

  console.log("Throwing a Pokeball at " + pokemonName + "...");

  const base_exp = pokemon.base_experience;
  const roll = Math.random();
  if(base_exp * roll > 40){
    console.log(pokemonName + " was caught!");
    state.pokedex[pokemonName] = pokemon;
  }
  else{
    console.log(pokemonName + " escaped!");
  }
}