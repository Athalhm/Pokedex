import { useEffect } from "react";
import { Link, useLocation, useParams } from "react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { usePokemonDetail } from "@/hooks/usePokemonDetail";
import { useEvolutionChain, usePokemonSpecies } from "@/hooks/usePokemonSpecies";
import {
  cleanFlavorText,
  flattenEvolutionChain,
  formatName,
  formatNumber,
  getIdFromUrl,
} from "@/lib/pokemon";
import StatBar from "@/components/StatBar";
import TypeBadge from "@/components/TypeBadge";
import EvolutionChain from "@/components/EvolutionChain";
import ErrorState from "@/components/ErrorState";

export default function PokemonDetailPage() {
  const { id } = useParams();
  // Halaman list asal (mis. "/?q=char"), supaya "Back" tidak mereset search
  const from = (useLocation().state as { from?: string } | null)?.from ?? "/";
  const { data, isPending, isError } = usePokemonDetail(id);

  // Detail (termasuk pindah antar evolusi) selalu mulai dari atas
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  // Pakai species dari data detail: form seperti deoxys-attack (id 10001)
  // tidak punya pokemon-species/10001, tapi species-nya tetap deoxys
  const species = usePokemonSpecies(
    data ? getIdFromUrl(data.species.url) : undefined,
  );
  const evolution = useEvolutionChain(species.data?.evolution_chain?.url);

  if (isPending) {
    return (
      <div className="mx-auto max-w-6xl space-y-6 p-8">
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto max-w-6xl p-8">
        <ErrorState
          title="Pokémon not found"
          message={`We couldn't find a Pokémon with the ID or name "${id}".`}
          backTo={from}
          backLabel="Back to list"
        />
      </div>
    );
  }

  const image =
    data.sprites.other?.["official-artwork"]?.front_default ??
    data.sprites.front_default;
  const heightInMeters = data.height / 10;
  const weightInKg = data.weight / 10;

  const flavor = species.data?.flavor_text_entries.find(
    (entry) => entry.language.name === "en",
  );
  const description = flavor ? cleanFlavorText(flavor.flavor_text) : null;

  const stages = evolution.data ? flattenEvolutionChain(evolution.data.chain) : [];
  const hasEvolution = stages.length > 1;

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-8">
      <Link to={from} className="text-sm underline">
        ← Back
      </Link>
      <Card>
        <CardContent className="grid gap-8 p-6 md:grid-cols-3">
          {image ? (
            <img
              src={image}
              alt={formatName(data.name)}
              className="aspect-square w-full object-contain"
            />
          ) : (
            <div className="aspect-square w-full bg-muted" />
          )}

          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">
                {formatNumber(data.id)}
              </p>
              <h1 className="text-3xl font-bold">{formatName(data.name)}</h1>
            </div>
            <div className="flex gap-2">
              {data.types.map((t) => (
                <TypeBadge key={t.type.name} type={t.type.name} />
              ))}
            </div>
            <p className="text-sm">
              Height: {heightInMeters} m · Weight: {weightInKg} kg
            </p>
            <div className="space-y-2">
              <h2 className="font-semibold">Description</h2>
              {species.isPending ? (
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              ) : (
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {description ?? "No description available."}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <h2 className="font-semibold">Habitat</h2>
              {species.isPending ? (
                <Skeleton className="h-4 w-24" />
              ) : (
                // PokeAPI hanya punya data habitat untuk Gen I–III
                <p className="text-sm text-muted-foreground">
                  {species.data?.habitat ? formatName(species.data.habitat.name) : "Unknown"}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="font-semibold">Base Stats</h2>
            {data.stats.map((s) => (
              <StatBar
                key={s.stat.name}
                name={s.stat.name}
                value={s.base_stat}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      {evolution.isPending && species.data?.evolution_chain && (
        <Skeleton className="h-48 w-full" />
      )}
      {hasEvolution && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Evolution</h2>
          <EvolutionChain stages={stages} currentId={data.id} from={from} />
        </section>
      )}
    </div>
  );
}
