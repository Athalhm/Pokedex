import { formatName } from "@/lib/pokemon";
import { Progress } from "./ui/progress";

const STAT_LABELS: Record<string, string> = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Atk",
  "special-defense": "Sp. Def",
  speed: "Speed",
};

// Base stat tertinggi di semua Pokémon (HP Blissey/Chansey = 255)
const MAX_STAT = 255;

interface StatBarProps {
  name: string;
  value: number;
}

export default function StatBar({ name, value }: StatBarProps) {
  const label = STAT_LABELS[name] || formatName(name);
  const percent = Math.min(100, (value / MAX_STAT) * 100);

  return (
    <div className="flex items-center gap-3">
      <span className="w-32 text-sm text-muted-foreground">{label}</span>
      <span className="w-10 text-right text-sm font-semibold">{value}</span>
      <Progress value={percent} className="flex-1" />
    </div>
  );
}
