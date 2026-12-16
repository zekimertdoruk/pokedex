import { AnyARecord } from "node:dns";
import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  public cache:Cache

  constructor(interval:number) {
    this.cache = new Cache(interval);
  }

  closeCache(){
    this.cache.stopReapLoop();
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL || `${PokeAPI.baseURL}/location-area`;

    const cacheCheck = this.cache.get<ShallowLocations>(url);
    if(cacheCheck != undefined){
      return cacheCheck;
    }

    try {
      const response = await fetch(url,{method: "GET"})
      
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }

      const locations = await response.json();
      this.cache.add<ShallowLocations>(url,locations);
      return locations;
    } catch (e){
      throw new Error(`Error fetching locations: ${(e as Error).message}`);
    }
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

    const cacheCheck = this.cache.get<Location>(url);
    if(cacheCheck != undefined){
      return cacheCheck;
    }

    try{
      const response = await fetch(url,{method: "GET"})
          
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }

      const location = await response.json();
      this.cache.add<Location>(url,location);
      return location;
    }catch (e){
      throw new Error(`Error fetching location: ${(e as Error).message}`);
    }
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;

    const cacheCheck = this.cache.get<Pokemon>(url);
    if(cacheCheck != undefined){
      return cacheCheck;
    }

    try{
      const response = await fetch(url,{method: "GET"})
          
      if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}`);
      }

      const pokemon = await response.json();
      this.cache.add<Pokemon>(url,pokemon);
      return pokemon;
    }catch (e){
      throw new Error(`Error fetching pokemon: ${(e as Error).message}`);
    }
  }
}

export type ShallowLocations = {
  count: number
  next: string
  previous: string
  results: {
    name: string
    url: string
  }[]
};

export type Location = {
  id: number
  name: string
  game_index: number
  encounter_method_rates: {
    encounter_method: {
      name: string
      url: string
    }
    version_details: {
      rate: number
      version: {
        name: string
        url: string
      }
    }[]
  }[]
  location: {
    name: string
    url: string
  }
  names: {
    name: string
    language: {
      name: string
      url: string
    }
  }[]
  pokemon_encounters: {
    pokemon: {
      name: string
      url: string
    }
    version_details: {
      version: {
        name: string
        url: string
      }
      max_chance: number
      encounter_details: {
        min_level: number
        max_level: number
        chance: number
        method: {
          name: string
          url: string
        }
        condition_values: any[]
      }[]
    }[]
  }[]
};

export type Pokemon = {
  id: number
  name: string
  base_experience: number
  height: number
  weight: number
  stats: {
    base_stat: number
    effort: number
    stat: {
      name: string
      url: string
    }
  }[]
  types: {
    slot: number
    type: {
      name: string
      url: string
    }
  }[]
}