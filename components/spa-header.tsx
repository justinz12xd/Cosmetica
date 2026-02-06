import { CalendarDays, Sparkles } from "lucide-react"

export function SpaHeader() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold tracking-tight text-foreground">
              La Galia Academy Ec
            </h1>
            <p className="text-xs text-muted-foreground">Cursos de Profesionales Estéticos en Manta</p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-secondary px-4 py-2">
          <CalendarDays className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-secondary-foreground">
            {new Date().toLocaleDateString("es-MX", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>
      </div>
    </header>
  )
}
