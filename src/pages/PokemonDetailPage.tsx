import { Link, useParams } from "react-router";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { usePokemonDetail } from "@/hooks/usePokemonDetail";
import { formatName, formatNumber } from "@/lib/pokemon";
import StatBar from "@/components/StatBar";
import TypeBadge from "@/components/TypeBadge";
import { useEffect } from "react";

export default function PokemonDetailPage() {
  const { id } = useParams();
  const { data, isPending, isError } = usePokemonDetail(id);

  useEffect(() => {
    console.log(data);
  }, []);

  if (isPending) {
    return (
      <div className="mx-auto max-w-3xl space-y-6 p-8">
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto max-w-3xl space-y-4 p-8">
        <p>Pokémon tidak ditemukan</p>
        <Link to="/" className="underline">
          Kembali ke daftar
        </Link>
      </div>
    );
  }

  const image =
    data.sprites.other?.["official-artwork"]?.front_default ??
    data.sprites.front_default;
  const heightInMeters = data.height / 10;
  const weightInKg = data.weight / 10;

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-8">
      <Link to="/" className="text-sm underline">
        ← Kembali
      </Link>
      <Card>
        <CardContent className="grid gap-6 p-6 md:grid-cols-2">
          {image ? (
            <img
              src={image}
              alt={formatName.name}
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
              Tinggi: {heightInMeters} m, Berat: {weightInKg} kg
            </p>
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
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
