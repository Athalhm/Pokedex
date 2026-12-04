import { fetchData, BASE_URL } from "./client";
import type { Pokemon, PokemonListResponse } from "@/types/pokemon";

export const getPokemonList = async (offset: number, limit: number = 20): Promise<PokemonListResponse> => {
    const url = `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`
    return fetchData<PokemonListResponse>(url)
}

export const getPokemonDetail = async (idOrName: string | number): Promise<Pokemon> => {
    const key = String(idOrName).toLowerCase()
    const url = `${BASE_URL}/pokemon/${key}`
    return fetchData<Pokemon>(url)
}
