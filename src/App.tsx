import { Socials } from "@/components/socials"
import { ThemeToggle } from "@/components/theme-toggle"
import { Badge } from "@/components/ui/badge"

export function App() {
  return (
    <main id="home" className="bg-grid min-h-svh px-6 py-12">
      <div className="mx-auto flex max-w-3xl flex-col gap-10">
        {/* Header */}
        <header className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <Badge variant="lime">DEVWEB3JOGJA</Badge>
            <div className="flex flex-wrap items-center justify-end gap-2">
              <Socials />
              <ThemeToggle />
            </div>
          </div>
          <h1 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">
            Workshop Amikom
          </h1>
        </header>
      </div>
    </main>
  )
}

export default App
