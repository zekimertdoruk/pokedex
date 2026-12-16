import { PokeAPI } from "./pokeapi.js";

export async function baseexp_test(){
    const pokeapi = new PokeAPI(100_000);
    let i = 1;
    let max_exp = 0;
    try{
    while(true){
        const pokemon = await pokeapi.fetchPokemon(i.toString());
        if(pokemon.base_experience > max_exp){
            max_exp = pokemon.base_experience;
        }
        if(i % 100 == 0){
            console.log(max_exp);
        }
        i++;
    }}catch(e){
        console.log(max_exp);
    }
}