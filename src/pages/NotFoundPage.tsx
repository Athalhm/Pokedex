import { Link } from "react-router"
import { buttonVariants } from "@/components/ui/button"

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-8 py-24 text-center">
      <img src="/pokeball.png" alt="" className="size-24 opacity-80" />
      <p className="text-5xl font-bold">404</p>
      <h1 className="text-xl font-semibold">Page not found</h1>
      <p className="text-sm text-muted-foreground">
        This page doesn&apos;t exist or has fled into the tall grass.
      </p>
      <Link to="/" className={buttonVariants()}>
        Back to home
      </Link>
    </div>
  )
}
