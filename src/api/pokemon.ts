import { fetchData, BASE_URL } from "./client";
import type { EvolutionChain, Pokemon, PokemonListResponse, PokemonSpecies, SpeciesGroup, TypeDetail } from "@/types/pokemon";

export const getPokemonSpecies = async (idOrName: string | number): Promise<PokemonSpecies> => {
    const key = String(idOrName).toLowerCase()
    return fetchData<PokemonSpecies>(`${BASE_URL}/pokemon-species/${key}`)
}

export const getEvolutionChain = async (url: string): Promise<EvolutionChain> => {
    return fetchData<EvolutionChain>(url)
}

export const getPokemonList = async (offset: number, limit: number = 20): Promise<PokemonListResponse> => {
    const url = `${BASE_URL}/pokemon?offset=${offset}&limit=${limit}`
    return fetchData<PokemonListResponse>(url)
}

// Hanya name + url (~1300 item), ringan untuk dimuat sekali sebagai indeks pencarian
export const getAllPokemonNames = async (): Promise<PokemonListResponse> => {
    const url = `${BASE_URL}/pokemon?offset=0&limit=100000`
    return fetchData<PokemonListResponse>(url)
}

export const getPokemonDetail = async (idOrName: string | number): Promise<Pokemon> => {
    const key = String(idOrName).toLowerCase()
    const url = `${BASE_URL}/pokemon/${key}`
    return fetchData<Pokemon>(url)
}

export const getType = async (name: string): Promise<TypeDetail> => {
    return fetchData<TypeDetail>(`${BASE_URL}/type/${name}`)
}

export const getGeneration = async (id: number): Promise<SpeciesGroup> => {
    return fetchData<SpeciesGroup>(`${BASE_URL}/generation/${id}`)
}

export const getHabitat = async (name: string): Promise<SpeciesGroup> => {
    return fetchData<SpeciesGroup>(`${BASE_URL}/pokemon-habitat/${name}`)
}

export const getColor = async (name: string): Promise<SpeciesGroup> => {
    return fetchData<SpeciesGroup>(`${BASE_URL}/pokemon-color/${name}`)
}
