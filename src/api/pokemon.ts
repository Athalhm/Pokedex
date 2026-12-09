import { fetchData, BASE_URL } from "./client";
import type { Pokemon, PokemonListResponse } from "@/types/pokemon";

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
