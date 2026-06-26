import { Socials } from "@/components/socials"
import { ThemeToggle } from "@/components/theme-toggle"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function Navbar() {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <Button
          asChild
          variant="outline"
          size="icon"
          aria-label="DevWeb3Jogja"
          className="dark:bg-white dark:hover:bg-white"
        >
          <a
            href="https://web3jogja.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/apple-touch-icon.png"
              alt="DevWeb3Jogja"
              className="size-7 object-contain"
            />
          </a>
        </Button>
        <Badge variant="lime" className="h-11 px-3 text-sm">
          DEVWEB3JOGJA
        </Badge>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2">
        <Socials />
        <ThemeToggle />
      </div>
    </div>
  )
}

export default Navbar
