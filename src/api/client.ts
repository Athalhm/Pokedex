export const BASE_URL= 'https://pokeapi.co/api/v2'

export async function fetchData<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch data ${response.status} from ${url}`);
  }
  return response.json()
}