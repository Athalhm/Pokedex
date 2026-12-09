import { RotateCw, TriangleAlert } from "lucide-react"
import { Link } from "react-router"
import { Button, buttonVariants } from "@/components/ui/button"

interface ErrorStateProps {
  title: string
  message?: string
  onRetry?: () => void
  backTo?: string
  backLabel?: string
}

export default function ErrorState({
  title,
  message,
  onRetry,
  backTo,
  backLabel = "Back to home",
}: ErrorStateProps) {
  return (
    <div role="alert" className="flex flex-col items-center gap-3 py-16 text-center">
      <TriangleAlert className="size-10 text-destructive" aria-hidden />
      <h2 className="text-lg font-semibold">{title}</h2>
      {message && <p className="max-w-sm text-sm text-muted-foreground">{message}</p>}
      {(onRetry || backTo) && (
        <div className="mt-2 flex gap-2">
          {onRetry && (
            <Button onClick={onRetry}>
              <RotateCw />
              Try again
            </Button>
          )}
          {backTo && (
            <Link to={backTo} className={buttonVariants({ variant: "outline" })}>
              {backLabel}
            </Link>
          )}
        </div>
      )}
    </div>
  )
}
